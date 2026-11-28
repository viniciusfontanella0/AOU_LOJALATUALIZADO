import assert from "node:assert/strict";
import { once } from "node:events";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

process.env.DB_PATH = ":memory:";
process.env.JWT_SECRET = randomBytes(32).toString("hex");

const { default: app } = await import("../src/server.js");
const { default: banco } = await import("../src/database/conexao.js");

test("cadastro, catálogo, carrinho, compras e administração por HTTP", async (t) => {
  const servidor = app.listen(0, "127.0.0.1");
  t.after(() => servidor.close());
  t.after(() => banco.close());
  await once(servidor, "listening");

  async function chamar(metodo, rota, status, token, body) {
    const resposta = await globalThis.fetch(
      `http://127.0.0.1:${servidor.address().port}${rota}`,
      {
        method: metodo,
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          ...(body && { "Content-Type": "application/json" })
        },
        body: JSON.stringify(body)
      }
    );
    assert.equal(resposta.status, status, `${metodo} ${rota}`);
    return resposta.json();
  }

  await chamar("GET", "/status", 200);
  await chamar("GET", "/produtos", 401);
  const credenciais = { email: "cliente@example.com", senha: "teste123" };
  const cadastro = { nome: "Cliente", admin: true, ...credenciais };
  const cliente = await chamar("POST", "/usuarios", 201, null, cadastro);
  assert.deepEqual(Object.keys(cliente).sort(), ["email", "id", "nome"]);
  await chamar("POST", "/usuarios", 409, null, cadastro);
  await chamar("POST", "/login", 401, null, { ...credenciais, senha: "incorreta" });
  const { token } = await chamar("POST", "/login", 200, null, credenciais);
  const credenciaisAdmin = { ...credenciais, email: "admin@example.com" };
  const admin = await chamar("POST", "/usuarios", 201, null, {
    nome: "Admin", ...credenciaisAdmin
  });
  const { token: tokenAdmin } = await chamar("POST", "/login", 200, null, credenciaisAdmin);

  const produto = {
    nome: "Produto de teste", descricao: "Descrição", preco: 100,
    categoria: "casa", estoque: 4, imagem: "https://example.com/produto.png"
  };
  for (const [metodo, rota] of [
    ["POST", "/produtos"], ["PUT", "/produtos/1"], ["DELETE", "/produtos/1"]
  ]) {
    await chamar(metodo, rota, 401, null, produto);
    await chamar(metodo, rota, 401, "invalido", produto);
    await chamar(metodo, rota, 403, token, produto);
  }

  banco.prepare("UPDATE usuarios SET admin = 1 WHERE id = ?").run(admin.id);
  const criado = await chamar("POST", "/produtos", 201, tokenAdmin, produto);
  const rotaProduto = `/produtos/${criado.id}`;
  await chamar("PUT", rotaProduto, 200, tokenAdmin, { ...produto, estoque: 3 });
  assert.equal((await chamar("GET", rotaProduto, 200, token)).estoque, 3);
  assert.equal((await chamar("GET", "/produtos?categoria=casa&busca=Produto", 200, token))[0].id, criado.id);
  assert.ok((await chamar("GET", "/categorias", 200, token)).some(({ id }) => id === "casa"));
  assert.ok((await chamar("GET", "/formas-pagamento", 200, token)).some(({ id }) => id === "pix"));

  const item = { produtoId: criado.id, quantidade: 1 };
  const carrinho = await chamar("POST", "/carrinho/itens", 201, token, item);
  assert.equal(carrinho.usuarioId, cliente.id);
  assert.equal(carrinho.itens[0].produtoId, criado.id);
  assert.equal(carrinho.quantidadeTotal, 1);
  const rotaItem = `/carrinho/itens/${criado.id}`;
  await chamar("DELETE", rotaProduto, 400, tokenAdmin);
  await chamar("DELETE", rotaItem, 200, token);
  await chamar("POST", "/carrinho/itens", 201, token, item);
  await chamar("DELETE", "/carrinho", 200, token);
  await chamar("POST", "/carrinho/itens", 201, token, item);
  await chamar("PUT", rotaItem, 200, token, { quantidade: 2 });

  const pagamento = { formaPagamento: "pix" };
  await chamar("POST", "/compras", 400, token, { formaPagamento: "invalida" });
  await chamar("PUT", rotaProduto, 200, tokenAdmin, { ...produto, estoque: 1 });
  await chamar("POST", "/compras", 400, token, pagamento);
  await chamar("PUT", rotaProduto, 200, tokenAdmin, { ...produto, estoque: 3 });
  banco.exec(`
    CREATE TRIGGER falhar_checkout BEFORE DELETE ON itens_carrinho
    BEGIN SELECT RAISE(ABORT, 'Falha de teste'); END;
  `);
  await chamar("POST", "/compras", 500, token, pagamento);
  banco.exec("DROP TRIGGER falhar_checkout");
  assert.equal((await chamar("GET", rotaProduto, 200, token)).estoque, 3);
  assert.equal((await chamar("GET", "/carrinho", 200, token)).quantidadeTotal, 2);
  assert.deepEqual(await chamar("GET", "/compras", 200, token), []);

  const compra = await chamar("POST", "/compras", 201, token, pagamento);
  assert.deepEqual(Object.keys(compra).sort(), [
    "criadaEm", "formaPagamento", "id", "itens", "quantidadeTotal",
    "status", "total", "usuarioId"
  ]);
  assert.equal(compra.usuarioId, cliente.id);
  assert.equal(compra.itens[0].produtoId, criado.id);
  assert.equal(compra.quantidadeTotal, 2);
  assert.equal(compra.total, 200);
  assert.equal(compra.formaPagamento, "pix");
  assert.equal(new Date(compra.criadaEm).toISOString(), compra.criadaEm);
  assert.equal((await chamar("GET", rotaProduto, 200, token)).estoque, 1);
  assert.equal((await chamar("GET", "/carrinho", 200, token)).quantidadeTotal, 0);
  assert.deepEqual(await chamar("GET", "/compras", 200, token), [compra]);
  assert.deepEqual(await chamar("GET", `/compras/${compra.id}`, 200, token), compra);
  await chamar("GET", `/compras/${compra.id}`, 404, tokenAdmin);
  assert.deepEqual(await chamar("GET", "/compras", 200, tokenAdmin), []);

  await chamar("DELETE", rotaProduto, 200, tokenAdmin);
  assert.deepEqual(await chamar("GET", `/compras/${compra.id}`, 200, token), compra);
  banco.prepare("UPDATE usuarios SET admin = 0 WHERE id = ?").run(admin.id);
  await chamar("POST", "/produtos", 403, tokenAdmin, produto);
});

test("migra banco antigo e mantém produto excluído após reabrir", (t) => {
  const pasta = mkdtempSync(join(tmpdir(), "api-loja-"));
  t.after(() => rmSync(pasta, { recursive: true, force: true }));
  const caminho = join(pasta, "teste.db");
  const legado = new DatabaseSync(caminho);
  legado.exec(`
    CREATE TABLE usuarios (
      id INTEGER PRIMARY KEY, nome TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL
    );
    INSERT INTO usuarios VALUES (1, 'Legado', 'legado@example.com', 'hash-de-teste');
  `);
  legado.close();

  function abrirBanco(codigo) {
    const resultado = spawnSync(process.execPath, [
      "--input-type=module", "-e", `
        import assert from "node:assert/strict";
        import banco from ${JSON.stringify(new URL("../src/database/conexao.js", import.meta.url).href)};
        ${codigo}
        banco.close();
      `
    ], { cwd: pasta, env: { ...process.env, DB_PATH: caminho }, encoding: "utf8" });
    assert.ifError(resultado.error);
    assert.equal(resultado.status, 0, resultado.stderr);
  }

  abrirBanco(`
    const usuario = banco.prepare("SELECT nome, admin FROM usuarios WHERE id = 1").get();
    assert.equal(usuario.nome, "Legado");
    assert.equal(usuario.admin, 0);
    assert.equal(banco.prepare("DELETE FROM produtos WHERE id = 1").run().changes, 1);
  `);
  abrirBanco(`
    assert.equal(banco.prepare("SELECT id FROM produtos WHERE id = 1").get(), undefined);
    assert.ok(banco.prepare("SELECT id FROM produtos WHERE id = 2").get());
  `);
});

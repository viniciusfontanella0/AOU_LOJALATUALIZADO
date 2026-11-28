
import banco from "../database/conexao.js";

export function listarProdutos(categoria, busca) {
  let sql = "SELECT * FROM produtos WHERE 1 = 1";
  const parametros = [];

  if (categoria) {
    sql += " AND categoria = ?";
    parametros.push(categoria);
  }

  if (busca) {
    sql += " AND nome LIKE ?";
    parametros.push(`%${busca}%`);
  }

  return banco.prepare(sql).all(...parametros);
}

export function buscarPorId(id) {
  return banco.prepare(
    "SELECT * FROM produtos WHERE id = ?"
  ).get(id);
}


export function criarProduto(produto) {

    const resultado = banco.prepare(`
        INSERT INTO produtos (
            nome,
            descricao,
            preco,
            categoria,
            estoque,
            imagem
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `).run(
        produto.nome,
        produto.descricao,
        produto.preco,
        produto.categoria,
        produto.estoque,
        produto.imagem
    );

    return buscarPorId(Number(resultado.lastInsertRowid));
}
export function atualizarProduto(id, produto) {

    banco.prepare(`
        UPDATE produtos
        SET nome = ?,
            descricao = ?,
            preco = ?,
            categoria = ?,
            estoque = ?,
            imagem = ?
        WHERE id = ?
    `).run(
        produto.nome,
        produto.descricao,
        produto.preco,
        produto.categoria,
        produto.estoque,
        produto.imagem,
        id
    );

    return buscarPorId(id);
}
export function removerProduto(id) {

    return banco.prepare(`
        DELETE FROM produtos
        WHERE id = ?
    `).run(id);
}
export function produtoEmCarrinho(id) {

    return banco.prepare(`
        SELECT COUNT(*) AS total
        FROM itens_carrinho
        WHERE produto_id = ?
    `).get(id).total > 0;
}
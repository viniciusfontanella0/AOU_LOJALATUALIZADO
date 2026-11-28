
import express from "express";
import { fileURLToPath } from "node:url";
import { autenticar, exigirAdmin } from "./middlewares/autenticar.js";
import * as usuarioController from "./controllers/usuarioController.js";
import * as produtoController from "./controllers/produtoController.js";
import * as categoriaController from "./controllers/categoriaController.js";
import * as formaPagamentoController from "./controllers/formaPagamentoController.js";
import * as carrinhoController from "./controllers/carrinhoController.js";
import * as compraController from "./controllers/compraController.js";

const app = express();
const PORTA = Number(process.env.PORT || 3000);

// Configuração do CORS
app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");

  response.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,PATCH,DELETE,OPTIONS"
  );

  response.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
});

// Permite receber dados JSON
app.use(express.json());
app.use((erro, request, response, next) => {

    if (erro.type === "entity.parse.failed") {
        return response.status(400).json({
            erro: "JSON inválido"
        });
    }

    next(erro);
});

// ========================================
// ROTAS PÚBLICAS - NÃO PRECISAM DE TOKEN
// ========================================

app.get("/", (request, response) => {
  return response.status(200).json({
    status: "API da Loja funcionando"
  });
});

app.get("/status", (request, response) => {
  return response.status(200).json({
    status: "online"
  });
});

// Cadastro de usuários
app.post("/usuarios", usuarioController.cadastrar);

// Login
app.post("/login", usuarioController.login);

// ========================================
// ROTAS PROTEGIDAS - EXIGEM TOKEN JWT
// ========================================

app.use(autenticar);

// Rotas de produtos
app.get("/produtos", produtoController.listarProdutos);
app.get("/produtos/:id", produtoController.buscarPorId);

// Listagem de categorias
app.get("/categorias", categoriaController.listarCategorias);
app.get("/formas-pagamento", formaPagamentoController.listarFormasPagamento);
// Rotas do carrinho
app.get("/carrinho", carrinhoController.consultarCarrinho);

app.post("/carrinho/itens", carrinhoController.adicionarItem);

app.put("/carrinho/itens/:produtoId", carrinhoController.atualizarQuantidade);

app.delete("/carrinho/itens/:produtoId", carrinhoController.removerItem);

app.delete("/carrinho", carrinhoController.esvaziarCarrinho);
// Rotas de compras
app.post("/compras", compraController.finalizarCompra);

app.get("/compras", compraController.listarCompras);

app.get("/compras/:id", compraController.buscarCompra);
// Administração de produtos
app.post("/produtos", exigirAdmin, produtoController.criarProduto);
app.put("/produtos/:id", exigirAdmin, produtoController.atualizarProduto);
app.delete("/produtos/:id", exigirAdmin, produtoController.removerProduto);
// Rotas de consulta e compra implementadas:
// GET /produtos
// GET /produtos/:id
// GET /categorias
// GET /formas-pagamento
// GET /carrinho
// POST /carrinho/itens
// PUT /carrinho/itens/:produtoId
// DELETE /carrinho/itens/:produtoId
// DELETE /carrinho
// POST /compras
// GET /compras
// GET /compras/:id

// Rota não encontrada
app.use((request, response) => {
  return response.status(404).json({
    erro: `Rota não encontrada: ${request.method} ${request.path}`
  });
});

// Inicia o servidor
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.env.JWT_SECRET?.trim()) {
    throw new Error("Configure JWT_SECRET antes de iniciar a API.");
  }
  app.listen(PORTA, "0.0.0.0", () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;


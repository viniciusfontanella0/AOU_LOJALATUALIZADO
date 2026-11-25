
import express from "express";
import { fileURLToPath } from "node:url";
import { autenticar } from "./middlewares/autenticar.js";
import * as usuarioController from "./controllers/usuarioController.js";
import * as produtoController from "./controllers/produtoController.js";
import * as categoriaController from "./controllers/categoriaController.js";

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
// Futuramente adicionaremos aqui:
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
  app.listen(PORTA, () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;


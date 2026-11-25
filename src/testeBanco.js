import banco from "./database/conexao.js";

const tabelas = banco.prepare(`
  SELECT name
  FROM sqlite_master
  WHERE type = 'table'
`).all();

console.log("Tabelas:", tabelas);

const produtos = banco.prepare(
  "SELECT COUNT(*) AS total FROM produtos"
).get();

console.log("Total de produtos:", produtos.total);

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

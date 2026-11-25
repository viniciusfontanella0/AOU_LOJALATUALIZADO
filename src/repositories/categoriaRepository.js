import banco from "../database/conexao.js";

export function listarCategorias() {
  return banco.prepare("SELECT * FROM categorias").all();
}
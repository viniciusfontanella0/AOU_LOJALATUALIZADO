import * as categoriaRepository from "../repositories/categoriaRepository.js";

export function listarCategorias() {
  return categoriaRepository.listarCategorias();
}
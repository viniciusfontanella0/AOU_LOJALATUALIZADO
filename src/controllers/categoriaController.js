import * as categoriaLogic from "../logic/categoriaLogic.js";

export function listarCategorias(request, response) {
  try {
    const categorias = categoriaLogic.listarCategorias();

    return response.status(200).json(categorias);
  } catch (error) {
    return response.status(500).json({
      erro: "Erro interno do servidor"
    });
  }
}
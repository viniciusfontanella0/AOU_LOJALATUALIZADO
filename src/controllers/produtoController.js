
import * as produtoLogic from "../logic/produtoLogic.js";

export function listarProdutos(request, response) {
  try {
    const { categoria, busca } = request.query;

    const produtos = produtoLogic.listarProdutos(categoria, busca);

    return response.status(200).json(produtos);
  } catch (error) {
    return response.status(error.status ?? 500).json({
      erro: error.message
    });
  }
}


export function buscarPorId(request, response) {
  try {
    const produto = produtoLogic.buscarPorId(request.params.id);

    return response.status(200).json(produto);
  } catch (error) {
    return response.status(error.status ?? 500).json({
      erro: error.message
    });
  }
}

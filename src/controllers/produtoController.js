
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
export function criarProduto(request, response) {
    try {

        const produto = produtoLogic.criarProduto(
            request.body
        );

        return response.status(201).json(produto);

    } catch (erro) {

        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}
export function atualizarProduto(request, response) {
    try {

        const produto = produtoLogic.atualizarProduto(
            request.params.id,
            request.body
        );

        return response.status(200).json(produto);

    } catch (erro) {

        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}
export function removerProduto(request, response) {
    try {

        const resultado = produtoLogic.removerProduto(
            request.params.id
        );

        return response.status(200).json(resultado);

    } catch (erro) {

        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}
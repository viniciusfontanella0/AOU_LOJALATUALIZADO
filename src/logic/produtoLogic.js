import * as produtoRepository from "../repositories/produtoRepository.js";

export function listarProdutos(categoria, busca) {
  return produtoRepository.listarProdutos(categoria, busca);
}

export function buscarPorId(id) {
  id = Number(id);

  if (!Number.isInteger(id) || id <= 0) {
    const erro = new Error("ID do produto inválido");
    erro.status = 400;
    throw erro;
  }

  const produto = produtoRepository.buscarPorId(id);

  if (!produto) {
    const erro = new Error("Produto não encontrado");
    erro.status = 404;
    throw erro;
  }

  return produto;
}

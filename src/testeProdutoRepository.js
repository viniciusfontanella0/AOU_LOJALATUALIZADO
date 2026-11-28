import * as produtoRepository from "./repositories/produtoRepository.js";

console.log("Produto encontrado:");
console.log(produtoRepository.buscarPorId(1));

console.log("Produto em algum carrinho:");
console.log(produtoRepository.produtoEmCarrinho(1));
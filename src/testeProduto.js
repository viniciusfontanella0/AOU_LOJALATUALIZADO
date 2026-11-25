
import * as produtoLogic from "./logic/produtoLogic.js";

console.log("Total de produtos:");
console.log(produtoLogic.listarProdutos().length);

console.log("Produto encontrado:");
console.log(produtoLogic.buscarPorId(1));

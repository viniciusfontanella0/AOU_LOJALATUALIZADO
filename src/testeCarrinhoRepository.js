import * as carrinhoRepository from "./repositories/carrinhoRepository.js";

const carrinho = carrinhoRepository.listarCarrinho(1);

console.log("Carrinho do usuário:");
console.log(carrinho);

console.log("Repository funcionando!");
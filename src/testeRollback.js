import banco from "./database/conexao.js";
import * as produtoRepository from "./repositories/produtoRepository.js";
import * as compraRepository from "./repositories/compraRepository.js";

console.log("Estoque inicial:");
console.log(produtoRepository.buscarPorId(1).estoque);

banco.exec("BEGIN IMMEDIATE");

try {

    // Diminuir temporariamente o estoque
    compraRepository.atualizarEstoque(1, 2);

    console.log("Estoque durante a transação:");
    console.log(produtoRepository.buscarPorId(1).estoque);

    // Simular um erro
    throw new Error("Erro simulado na compra");

} catch (erro) {

    banco.exec("ROLLBACK");

    console.log("Erro:", erro.message);

    console.log("Estoque após o ROLLBACK:");
    console.log(produtoRepository.buscarPorId(1).estoque);
}

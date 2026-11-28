import * as compraRepository from
    "./repositories/compraRepository.js";

console.log("Forma de pagamento:");
console.log(compraRepository.buscarFormaPagamento("pix"));

console.log("Histórico de compras:");
console.log(compraRepository.listarCompras(1));
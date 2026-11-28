export class Compra {
    constructor({ formaPagamento } = {}) {

        if (
            typeof formaPagamento !== "string" ||
            formaPagamento.trim() === ""
        ) {
            const erro = new Error("Informe a forma de pagamento");
            erro.status = 400;
            throw erro;
        }

        const formasPermitidas = [
            "pix",
            "cartao",
            "boleto"
        ];

        if (!formasPermitidas.includes(formaPagamento)) {
            const erro = new Error("Forma de pagamento inválida");
            erro.status = 400;
            throw erro;
        }

        this.forma_pagamento = formaPagamento;
    }
}
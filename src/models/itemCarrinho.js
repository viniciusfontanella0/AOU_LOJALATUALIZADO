export class ItemCarrinho {
    constructor({ produtoId, quantidade = 1 } = {}) {

        if (!Number.isInteger(produtoId) || produtoId <= 0) {
            const erro = new Error("ID do produto inválido");
            erro.status = 400;
            throw erro;
        }

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            const erro = new Error("Quantidade inválida");
            erro.status = 400;
            throw erro;
        }

        this.produto_id = produtoId;
        this.quantidade = quantidade;
    }
}
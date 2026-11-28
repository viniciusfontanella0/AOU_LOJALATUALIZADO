export class Produto {
    constructor({
        nome,
        descricao,
        preco,
        categoria,
        estoque,
        imagem
    } = {}) {

        if (typeof nome !== "string" || nome.trim() === "") {
            const erro = new Error("Nome do produto obrigatório");
            erro.status = 400;
            throw erro;
        }

        if (
            typeof descricao !== "string" ||
            descricao.trim() === ""
        ) {
            const erro = new Error("Descrição obrigatória");
            erro.status = 400;
            throw erro;
        }

        if (!Number.isInteger(preco) || preco <= 0) {
            const erro = new Error("Preço inválido");
            erro.status = 400;
            throw erro;
        }

        if (
            typeof categoria !== "string" ||
            categoria.trim() === ""
        ) {
            const erro = new Error("Categoria obrigatória");
            erro.status = 400;
            throw erro;
        }

        if (!Number.isInteger(estoque) || estoque < 0) {
            const erro = new Error("Estoque inválido");
            erro.status = 400;
            throw erro;
        }

        if (
            typeof imagem !== "string" ||
            imagem.trim() === ""
        ) {
            const erro = new Error("Imagem obrigatória");
            erro.status = 400;
            throw erro;
        }

        this.nome = nome.trim();
        this.descricao = descricao.trim();
        this.preco = preco;
        this.categoria = categoria;
        this.estoque = estoque;
        this.imagem = imagem;
    }
}
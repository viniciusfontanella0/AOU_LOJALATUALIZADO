import * as produtoLogic from "./logic/produtoLogic.js";

try {

    const produto = produtoLogic.criarProduto({
        nome: "Monitor Gamer",
        descricao: "Monitor de 24 polegadas",
        preco: 89990,
        categoria: "eletronicos",
        estoque: 10,
        imagem: "https://exemplo.com/monitor.jpg"
    });

    console.log("Produto cadastrado:");
    console.log(produto);

} catch (erro) {

    console.log("Erro:", erro.message);
}
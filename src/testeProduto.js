import { Produto } from "./models/produto.js";

try {

    const produto = new Produto({
        nome: "Monitor Gamer",
        descricao: "Monitor de 24 polegadas",
        preco: 89990,
        categoria: "eletronicos",
        estoque: 10,
        imagem: "https://exemplo.com/monitor.jpg"
    });

    console.log("Produto válido:", produto);

} catch (erro) {

    console.log("Erro:", erro.message);
}
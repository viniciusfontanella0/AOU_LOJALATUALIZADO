import { ItemCarrinho } from "./models/itemCarrinho.js";

try {

    const item = new ItemCarrinho({
        produtoId: 1
    });

    console.log("Item válido:", item);

} catch (erro) {

    console.log("Erro:", erro.message);
}
import * as carrinhoLogic from "./logic/carrinhoLogic.js";

try {
    console.log("Carrinho atual:");

    console.log(
        JSON.stringify(
            carrinhoLogic.consultarCarrinho(1),
            null,
            2
        )
    );

} catch (erro) {
    console.log("Erro:", erro.message);
}
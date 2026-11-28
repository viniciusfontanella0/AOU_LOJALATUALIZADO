import * as compraLogic from "./logic/compraLogic.js";

try {

    console.log("Histórico de compras:");

    console.log(
        JSON.stringify(
            compraLogic.listarCompras(1),
            null,
            2
        )
    );

} catch (erro) {

    console.log("Erro:", erro.message);
}
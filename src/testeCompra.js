import { Compra } from "./models/compra.js";

try {

    const compra = new Compra({
        formaPagamento: "pix"
    });

    console.log("Compra válida:", compra);

} catch (erro) {

    console.log("Erro:", erro.message);
}
import * as compraLogic from "../logic/compraLogic.js";

// Finalizar uma compra
export function finalizarCompra(request, response) {
    try {
        const compra = compraLogic.finalizarCompra(
            request.usuario.id,
            request.body
        );

        return response.status(201).json(compra);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Listar histórico de compras
export function listarCompras(request, response) {
    try {
        const compras = compraLogic.listarCompras(
            request.usuario.id
        );

        return response.status(200).json(compras);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Consultar detalhes de uma compra
export function buscarCompra(request, response) {
    try {
        const compra = compraLogic.buscarCompra(
            request.usuario.id,
            request.params.id
        );

        return response.status(200).json(compra);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}
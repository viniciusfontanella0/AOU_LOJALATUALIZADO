import * as carrinhoLogic from "../logic/carrinhoLogic.js";

// Consultar carrinho
export function consultarCarrinho(request, response) {
    try {
        const carrinho = carrinhoLogic.consultarCarrinho(
            request.usuario.id
        );

        return response.status(200).json(carrinho);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Adicionar produto
export function adicionarItem(request, response) {
    try {
        const carrinho = carrinhoLogic.adicionarItem(
            request.usuario.id,
            request.body
        );

        return response.status(201).json(carrinho);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Alterar quantidade
export function atualizarQuantidade(request, response) {
    try {
        const carrinho = carrinhoLogic.atualizarQuantidade(
            request.usuario.id,
            request.params.produtoId,
            request.body?.quantidade
        );

        return response.status(200).json(carrinho);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Remover produto
export function removerItem(request, response) {
    try {
        const carrinho = carrinhoLogic.removerItem(
            request.usuario.id,
            request.params.produtoId
        );

        return response.status(200).json(carrinho);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}

// Esvaziar carrinho
export function esvaziarCarrinho(request, response) {
    try {
        const carrinho = carrinhoLogic.esvaziarCarrinho(
            request.usuario.id
        );

        return response.status(200).json(carrinho);

    } catch (erro) {
        return response.status(erro.status ?? 500).json({
            erro: erro.message
        });
    }
}
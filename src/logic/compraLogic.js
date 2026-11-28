import { Compra } from "../models/compra.js";
import * as compraRepository from "../repositories/compraRepository.js";
import * as carrinhoRepository from "../repositories/carrinhoRepository.js";
import * as produtoRepository from "../repositories/produtoRepository.js";

// Formatar a compra conforme o contrato
function formatarCompra(compra) {

    const itens = compraRepository.listarItensCompra(compra.id)
        .map(item => ({
            produtoId: item.produto_id,
            nome: item.nome,
            preco: item.preco,
            imagem: item.imagem,
            quantidade: item.quantidade,
            subtotal: item.preco * item.quantidade
        }));

    return {
        id: compra.id,
        usuarioId: compra.usuario_id,
        itens,
        quantidadeTotal: compra.quantidade_total,
        total: compra.total,
        formaPagamento: compra.forma_pagamento,
        status: compra.status,
        criadaEm: compra.criada_em
    };
}

// Finalizar compra
export function finalizarCompra(usuarioId, body) {

    const compra = new Compra(body);

    compraRepository.iniciarTransacao();

    try {

        const pagamento = compraRepository.buscarFormaPagamento(
            compra.forma_pagamento
        );

        if (!pagamento) {
            const erro = new Error("Forma de pagamento inválida");
            erro.status = 400;
            throw erro;
        }

        const itens = carrinhoRepository.listarCarrinho(usuarioId);

        if (itens.length === 0) {
            const erro = new Error("Carrinho vazio");
            erro.status = 400;
            throw erro;
        }

        // Conferir o estoque novamente
        for (const item of itens) {

            const produto = produtoRepository.buscarPorId(
                item.produto_id
            );

            if (!produto) {
                const erro = new Error("Produto não encontrado");
                erro.status = 404;
                throw erro;
            }

            if (item.quantidade > produto.estoque) {
                const erro = new Error(
                    `Estoque insuficiente: há ${produto.estoque} unidade(s) de "${produto.nome}".`
                );
                erro.status = 400;
                throw erro;
            }
        }

        // Calcular quantidade e valor total
        const quantidadeTotal = itens.reduce(
            (soma, item) => soma + item.quantidade, 0
        );

        const total = itens.reduce(
            (soma, item) => soma + item.subtotal, 0
        );

        // Registrar a compra
        const compraId = compraRepository.criarCompra(
            usuarioId,
            quantidadeTotal,
            total,
            compra.forma_pagamento
        );

        // Registrar itens e diminuir estoque
        for (const item of itens) {

            compraRepository.adicionarItemCompra(
                compraId,
                item
            );

            compraRepository.atualizarEstoque(
                item.produto_id,
                item.quantidade
            );
        }

        // Esvaziar carrinho
        carrinhoRepository.esvaziarCarrinho(usuarioId);

        // Buscar e formatar a compra registrada
        const compraFinalizada = compraRepository.buscarCompra(
            usuarioId,
            compraId
        );

        const resultado = formatarCompra(compraFinalizada);

        compraRepository.confirmarTransacao();

        return resultado;

    } catch (erro) {

        compraRepository.desfazerTransacao();

        throw erro;
    }
}

// Listar histórico de compras
export function listarCompras(usuarioId) {

    const compras = compraRepository.listarCompras(usuarioId);

    return compras.map(formatarCompra);
}

// Consultar detalhes de uma compra
export function buscarCompra(usuarioId, id) {

    const compraId = Number(id);

    if (!Number.isInteger(compraId) || compraId <= 0) {
        const erro = new Error("ID da compra inválido");
        erro.status = 400;
        throw erro;
    }

    const compra = compraRepository.buscarCompra(
        usuarioId,
        compraId
    );

    if (!compra) {
        const erro = new Error("Compra não encontrada");
        erro.status = 404;
        throw erro;
    }

    return formatarCompra(compra);
}
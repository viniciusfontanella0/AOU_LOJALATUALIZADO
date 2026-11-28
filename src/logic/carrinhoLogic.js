import { ItemCarrinho } from "../models/itemCarrinho.js";
import * as carrinhoRepository from "../repositories/carrinhoRepository.js";
import * as produtoRepository from "../repositories/produtoRepository.js";

// Consultar carrinho
export function consultarCarrinho(usuarioId) {

    const registros = carrinhoRepository.listarCarrinho(usuarioId);

    const itens = registros.map(item => ({
        produtoId: item.produto_id,
        nome: item.nome,
        preco: item.preco,
        imagem: item.imagem,
        quantidade: item.quantidade,
        subtotal: item.subtotal
    }));

    return {
        usuarioId,
        itens,
        quantidadeTotal: itens.reduce(
            (soma, item) => soma + item.quantidade, 0
        ),
        total: itens.reduce(
            (soma, item) => soma + item.subtotal, 0
        )
    };
}

// Adicionar produto
export function adicionarItem(usuarioId, body) {

    const item = new ItemCarrinho(body);

    const produto = produtoRepository.buscarPorId(
        item.produto_id
    );

    if (!produto) {
        const erro = new Error("Produto não encontrado");
        erro.status = 404;
        throw erro;
    }

    const existente = carrinhoRepository.buscarItem(
        usuarioId,
        item.produto_id
    );

    const novaQuantidade =
        (existente?.quantidade ?? 0) + item.quantidade;

    if (novaQuantidade > produto.estoque) {
        const erro = new Error(
            `Estoque insuficiente: há ${produto.estoque} unidade(s) de "${produto.nome}".`
        );
        erro.status = 400;
        throw erro;
    }

    if (existente) {
        carrinhoRepository.atualizarQuantidade(
            usuarioId,
            item.produto_id,
            novaQuantidade
        );
    } else {
        carrinhoRepository.adicionarItem(
            usuarioId,
            item.produto_id,
            item.quantidade
        );
    }

    return consultarCarrinho(usuarioId);
}

// Alterar quantidade
export function atualizarQuantidade(
    usuarioId,
    produtoId,
    quantidade
) {

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        const erro = new Error("Quantidade inválida");
        erro.status = 400;
        throw erro;
    }

    const item = new ItemCarrinho({
        produtoId: Number(produtoId),
        quantidade
    });

    const existente = carrinhoRepository.buscarItem(
        usuarioId,
        item.produto_id
    );

    if (!existente) {
        const erro = new Error("Produto não encontrado no carrinho");
        erro.status = 404;
        throw erro;
    }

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

    carrinhoRepository.atualizarQuantidade(
        usuarioId,
        item.produto_id,
        item.quantidade
    );

    return consultarCarrinho(usuarioId);
}

// Remover produto
export function removerItem(usuarioId, produtoId) {

    const id = Number(produtoId);

    if (!Number.isInteger(id) || id <= 0) {
        const erro = new Error("ID do produto inválido");
        erro.status = 400;
        throw erro;
    }

    const existente = carrinhoRepository.buscarItem(
        usuarioId,
        id
    );

    if (!existente) {
        const erro = new Error("Produto não encontrado no carrinho");
        erro.status = 404;
        throw erro;
    }

    carrinhoRepository.removerItem(usuarioId, id);

    return consultarCarrinho(usuarioId);
}

// Esvaziar carrinho
export function esvaziarCarrinho(usuarioId) {

    carrinhoRepository.esvaziarCarrinho(usuarioId);

    return consultarCarrinho(usuarioId);
}
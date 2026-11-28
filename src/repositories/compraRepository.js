import banco from "../database/conexao.js";

// Consultar forma de pagamento
export function buscarFormaPagamento(id) {
    return banco.prepare(`
        SELECT * FROM formas_pagamento
        WHERE id = ?
    `).get(id);
}

// Registrar uma compra
export function criarCompra(
    usuarioId,
    quantidadeTotal,
    total,
    formaPagamento
) {
    const resultado = banco.prepare(`
        INSERT INTO compras (
            usuario_id,
            quantidade_total,
            total,
            forma_pagamento,
            status,
            criada_em
        )
        VALUES (?, ?, ?, ?, 'confirmada', ?)
    `).run(
        usuarioId,
        quantidadeTotal,
        total,
        formaPagamento,
        new Date().toISOString()
    );

    return Number(resultado.lastInsertRowid);
}

// Registrar os itens da compra
export function adicionarItemCompra(compraId, item) {
    return banco.prepare(`
        INSERT INTO itens_compra (
            compra_id,
            produto_id,
            nome,
            preco,
            imagem,
            quantidade
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `).run(
        compraId,
        item.produto_id,
        item.nome,
        item.preco,
        item.imagem,
        item.quantidade
    );
}

// Atualizar estoque
export function atualizarEstoque(produtoId, quantidade) {
    const resultado = banco.prepare(`
        UPDATE produtos
        SET estoque = estoque - ?
        WHERE id = ? AND estoque >= ?
    `).run(quantidade, produtoId, quantidade);

    if (resultado.changes === 0) {
        const erro = new Error("Estoque insuficiente");
        erro.status = 400;
        throw erro;
    }
}

// Listar compras do usuário
export function listarCompras(usuarioId) {
    return banco.prepare(`
        SELECT * FROM compras
        WHERE usuario_id = ?
        ORDER BY id DESC
    `).all(usuarioId);
}

// Buscar uma compra específica
export function buscarCompra(usuarioId, compraId) {
    return banco.prepare(`
        SELECT * FROM compras
        WHERE usuario_id = ? AND id = ?
    `).get(usuarioId, compraId);
}

// Listar os itens da compra
export function listarItensCompra(compraId) {
    return banco.prepare(`
        SELECT * FROM itens_compra
        WHERE compra_id = ?
    `).all(compraId);
}

export function iniciarTransacao() {
    banco.exec("BEGIN IMMEDIATE");
}

export function confirmarTransacao() {
    banco.exec("COMMIT");
}

export function desfazerTransacao() {
    banco.exec("ROLLBACK");
}
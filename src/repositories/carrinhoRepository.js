import banco from "../database/conexao.js";

// Listar os itens do carrinho
export function listarCarrinho(usuarioId) {
    return banco.prepare(`
        SELECT
            p.id AS produto_id,
            p.nome,
            p.preco,
            p.imagem,
            i.quantidade,
            p.preco * i.quantidade AS subtotal
        FROM itens_carrinho i
        JOIN produtos p ON p.id = i.produto_id
        WHERE i.usuario_id = ?
    `).all(usuarioId);
}

// Buscar um item do carrinho
export function buscarItem(usuarioId, produtoId) {
    return banco.prepare(`
        SELECT * FROM itens_carrinho
        WHERE usuario_id = ? AND produto_id = ?
    `).get(usuarioId, produtoId);
}

// Adicionar um produto
export function adicionarItem(usuarioId, produtoId, quantidade) {
    return banco.prepare(`
        INSERT INTO itens_carrinho (
            usuario_id,
            produto_id,
            quantidade
        )
        VALUES (?, ?, ?)
    `).run(usuarioId, produtoId, quantidade);
}

// Atualizar a quantidade
export function atualizarQuantidade(usuarioId, produtoId, quantidade) {
    return banco.prepare(`
        UPDATE itens_carrinho
        SET quantidade = ?
        WHERE usuario_id = ? AND produto_id = ?
    `).run(quantidade, usuarioId, produtoId);
}

// Remover um produto
export function removerItem(usuarioId, produtoId) {
    return banco.prepare(`
        DELETE FROM itens_carrinho
        WHERE usuario_id = ? AND produto_id = ?
    `).run(usuarioId, produtoId);
}

// Esvaziar o carrinho
export function esvaziarCarrinho(usuarioId) {
    return banco.prepare(`
        DELETE FROM itens_carrinho
        WHERE usuario_id = ?
    `).run(usuarioId);
}
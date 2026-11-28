import * as produtoRepository from "../repositories/produtoRepository.js";
import * as categoriaRepository from "../repositories/categoriaRepository.js";
import { Produto } from "../models/produto.js";
// Listar produtos com filtros
export function listarProdutos(categoria, busca) {

    if (categoria !== undefined) {

        const categorias =
            categoriaRepository.listarCategorias();

        const categoriaExiste = categorias.some(
            item => item.id === categoria
        );

        if (!categoriaExiste) {
            const erro = new Error("Categoria inválida");
            erro.status = 400;
            throw erro;
        }
    }

    return produtoRepository.listarProdutos(
        categoria,
        busca
    );
}

// Buscar produto pelo ID
export function buscarPorId(id) {

    const produtoId = Number(id);

    if (!Number.isInteger(produtoId) || produtoId <= 0) {
        const erro = new Error("ID do produto inválido");
        erro.status = 400;
        throw erro;
    }

    const produto = produtoRepository.buscarPorId(produtoId);

    if (!produto) {
        const erro = new Error("Produto não encontrado");
        erro.status = 404;
        throw erro;
    }

    return produto;
}

export function criarProduto(body) {

    const produto = new Produto(body);

    const categorias =
        categoriaRepository.listarCategorias();

    const categoriaExiste = categorias.some(
        item => item.id === produto.categoria
    );

    if (!categoriaExiste) {
        const erro = new Error("Categoria inválida");
        erro.status = 400;
        throw erro;
    }

    return produtoRepository.criarProduto(produto);
}
export function atualizarProduto(id, body) {

    const existente = buscarPorId(id);

    const produto = new Produto(body);

    const categorias =
        categoriaRepository.listarCategorias();

    const categoriaExiste = categorias.some(
        item => item.id === produto.categoria
    );

    if (!categoriaExiste) {
        const erro = new Error("Categoria inválida");
        erro.status = 400;
        throw erro;
    }

    return produtoRepository.atualizarProduto(
        existente.id,
        produto
    );
}
export function removerProduto(id) {

    const produto = buscarPorId(id);

    if (produtoRepository.produtoEmCarrinho(produto.id)) {

        const erro = new Error(
            "Não é possível excluir um produto que está em um carrinho"
        );

        erro.status = 400;
        throw erro;
    }

    produtoRepository.removerProduto(produto.id);

    return {
        mensagem: "Produto removido com sucesso"
    };
}
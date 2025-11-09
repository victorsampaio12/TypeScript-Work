"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProdutoModel = void 0;
class ProdutoModel {
    constructor(categoriaModel) {
        this.categoriaModel = categoriaModel;
        this.produtos = [];
        this.idCounter = 1;
    }
    criarProduto(nome, descricao, preco, quantidade, categoriaId) {
        const categoria = this.categoriaModel.buscarCategoriaPorId(categoriaId);
        if (!categoria) {
            console.log("Categoria não encontrada!");
            return undefined;
        }
        const novoProduto = {
            id: this.idCounter++,
            nome,
            descricao,
            preco,
            quantidade,
            categoriaId,
            dataCriacao: new Date(),
            dataAtualizacao: new Date(),
        };
        this.produtos.push(novoProduto);
        return novoProduto;
    }
    listarProdutos() {
        return this.produtos;
    }
    buscarProdutoPorId(id) {
        return this.produtos.find(produto => produto.id === id);
    }
    buscarProdutoPorNome(nome) {
        return this.produtos.find(produto => produto.nome === nome);
    }
    buscarProdutoPorCategoria(categoriaId) {
        return this.produtos.filter(produto => produto.categoriaId === categoriaId);
    }
    atualizarProduto(id, nome, descricao, preco, quantidade) {
        const produto = this.buscarProdutoPorId(id);
        if (produto) {
            produto.nome = nome;
            produto.descricao = descricao;
            produto.preco = preco;
            produto.quantidade = quantidade;
            produto.dataAtualizacao = new Date();
            return produto;
        }
        return undefined;
    }
    removerProduto(id) {
        const produtoIndex = this.produtos.findIndex(produto => produto.id === id);
        if (produtoIndex !== -1) {
            this.produtos.splice(produtoIndex, 1);
            return true;
        }
        return false;
    }
}
exports.ProdutoModel = ProdutoModel;

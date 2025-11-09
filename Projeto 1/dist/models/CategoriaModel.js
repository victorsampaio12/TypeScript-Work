"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaModel = void 0;
class CategoriaModel {
    constructor() {
        this.categorias = [];
        this.idCounter = 1;
    }
    criarCategoria(nome, descricao) {
        const novaCategoria = {
            id: this.idCounter++,
            nome,
            descricao,
            dataCriacao: new Date(),
        };
        this.categorias.push(novaCategoria);
        return novaCategoria;
    }
    listarCategorias() {
        return this.categorias;
    }
    buscarCategoriaPorId(id) {
        return this.categorias.find(categoria => categoria.id === id);
    }
    buscarCategoriaPorNome(nome) {
        return this.categorias.find(categoria => categoria.nome === nome);
    }
    atualizarCategoria(id, nome, descricao) {
        const categoria = this.buscarCategoriaPorId(id);
        if (categoria) {
            categoria.nome = nome;
            categoria.descricao = descricao;
            return categoria;
        }
        return undefined;
    }
    removerCategoria(id) {
        const categoriaIndex = this.categorias.findIndex(categoria => categoria.id === id);
        if (categoriaIndex !== -1) {
            this.categorias.splice(categoriaIndex, 1);
            return true;
        }
        return false;
    }
}
exports.CategoriaModel = CategoriaModel;

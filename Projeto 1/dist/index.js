"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = require("readline-sync");
const CategoriaModel_1 = require("./models/CategoriaModel");
const ProdutoModel_1 = require("./models/ProdutoModel");
const categoriaModel = new CategoriaModel_1.CategoriaModel();
const produtoModel = new ProdutoModel_1.ProdutoModel(categoriaModel);
function criarCategoria() {
    try {
        const nome = readlineSync.question("Nome da categoria: ");
        const descricao = readlineSync.question("Descrição da categoria: ");
        const categoria = categoriaModel.criarCategoria(nome, descricao);
        console.log("Categoria criada:", categoria);
    }
    catch (error) {
        console.error("Erro ao criar categoria:", error);
    }
    menuCategorias();
}
function listarCategorias() {
    try {
        const categorias = categoriaModel.listarCategorias();
        console.table(categorias);
    }
    catch (error) {
        console.error("Erro ao listar categorias:", error);
    }
    menuCategorias();
}
function buscarCategoria() {
    try {
        const id = readlineSync.questionInt("Digite o ID da categoria (ou 0 para buscar por nome): ");
        const categoria = id !== 0
            ? categoriaModel.buscarCategoriaPorId(id)
            : categoriaModel.buscarCategoriaPorNome(readlineSync.question("Digite o nome da categoria: "));
        console.log(categoria ? categoria : "Categoria não encontrada.");
    }
    catch (error) {
        console.error("Erro ao buscar categoria:", error);
    }
    menuCategorias();
}
function atualizarCategoria() {
    try {
        const id = readlineSync.questionInt("Digite o ID da categoria para atualizar: ");
        const nome = readlineSync.question("Novo nome: ");
        const descricao = readlineSync.question("Nova descrição: ");
        const categoriaAtualizada = categoriaModel.atualizarCategoria(id, nome, descricao);
        console.log(categoriaAtualizada ? "Categoria atualizada com sucesso!" : "Categoria não encontrada.");
    }
    catch (error) {
        console.error("Erro ao atualizar categoria:", error);
    }
    menuCategorias();
}
function removerCategoria() {
    try {
        const id = readlineSync.questionInt("Digite o ID da categoria a ser removida: ");
        const sucesso = categoriaModel.removerCategoria(id);
        console.log(sucesso ? "Categoria removida!" : "Erro: Categoria não encontrada ou contém produtos associados.");
    }
    catch (error) {
        console.error("Erro ao remover categoria:", error);
    }
    menuCategorias();
}
function criarProduto() {
    try {
        const nome = readlineSync.question("Nome do produto: ");
        const descricao = readlineSync.question("Descrição do produto: ");
        const preco = readlineSync.questionFloat("Preço do produto: ");
        const quantidade = readlineSync.questionInt("Quantidade: ");
        const categoriaId = readlineSync.questionInt("ID da categoria do produto: ");
        const produto = produtoModel.criarProduto(nome, descricao, preco, quantidade, categoriaId);
        console.log(produto ? "Produto criado com sucesso!" : "Erro: Categoria não encontrada.");
    }
    catch (error) {
        console.error("Erro ao criar produto:", error);
    }
    menuProdutos();
}
function listarProdutos() {
    try {
        const produtos = produtoModel.listarProdutos();
        console.table(produtos);
    }
    catch (error) {
        console.error("Erro ao listar produtos:", error);
    }
    menuProdutos();
}
function buscarProduto() {
    try {
        const id = readlineSync.questionInt("Digite o ID do produto (ou 0 para buscar por nome): ");
        const produto = id !== 0
            ? produtoModel.buscarProdutoPorId(id)
            : produtoModel.buscarProdutoPorNome(readlineSync.question("Digite o nome do produto: "));
        console.log(produto ? produto : "Produto não encontrado.");
    }
    catch (error) {
        console.error("Erro ao buscar produto:", error);
    }
    menuProdutos();
}
function atualizarProduto() {
    try {
        const id = readlineSync.questionInt("Digite o ID do produto para atualizar: ");
        const nome = readlineSync.question("Novo nome: ");
        const descricao = readlineSync.question("Nova descrição: ");
        const preco = readlineSync.questionFloat("Novo preço: ");
        const quantidade = readlineSync.questionInt("Nova quantidade: ");
        const produtoAtualizado = produtoModel.atualizarProduto(id, nome, descricao, preco, quantidade);
        console.log(produtoAtualizado ? "Produto atualizado com sucesso!" : "Produto não encontrado.");
    }
    catch (error) {
        console.error("Erro ao atualizar produto:", error);
    }
    menuProdutos();
}
function removerProduto() {
    try {
        const id = readlineSync.questionInt("Digite o ID do produto a ser removido: ");
        const sucesso = produtoModel.removerProduto(id);
        console.log(sucesso ? "Produto removido!" : "Erro: Produto não encontrado.");
    }
    catch (error) {
        console.error("Erro ao remover produto:", error);
    }
    menuProdutos();
}
function menuCategorias() {
    console.log("\n=== Gestão de Categorias ===");
    console.log("1. Criar Categoria");
    console.log("2. Listar Categorias");
    console.log("3. Buscar Categoria");
    console.log("4. Atualizar Categoria");
    console.log("5. Remover Categoria");
    console.log("0. Voltar");
    const opcao = readlineSync.questionInt("Escolha uma opção: ");
    switch (opcao) {
        case 1:
            criarCategoria();
            break;
        case 2:
            listarCategorias();
            break;
        case 3:
            buscarCategoria();
            break;
        case 4:
            atualizarCategoria();
            break;
        case 5:
            removerCategoria();
            break;
        case 0:
            menu();
            break;
        default:
            console.log("Opção inválida.");
            menuCategorias();
    }
}
function menuProdutos() {
    console.log("\n=== Gestão de Produtos ===");
    console.log("1. Criar Produto");
    console.log("2. Listar Produtos");
    console.log("3. Buscar Produto");
    console.log("4. Atualizar Produto");
    console.log("5. Remover Produto");
    console.log("0. Voltar");
    const opcao = readlineSync.questionInt("Escolha uma opção: ");
    switch (opcao) {
        case 1:
            criarProduto();
            break;
        case 2:
            listarProdutos();
            break;
        case 3:
            buscarProduto();
            break;
        case 4:
            atualizarProduto();
            break;
        case 5:
            removerProduto();
            break;
        case 0:
            menu();
            break;
        default:
            console.log("Opção inválida.");
            menuProdutos();
    }
}
function menu() {
    console.log("\n=== Menu Principal ===");
    console.log("1. Gestão de Categorias");
    console.log("2. Gestão de Produtos");
    console.log("0. Sair");
    const opcao = readlineSync.questionInt("Escolha uma opção: ");
    switch (opcao) {
        case 1:
            menuCategorias();
            break;
        case 2:
            menuProdutos();
            break;
        case 0:
            console.log("Saindo...");
            process.exit();
        default:
            console.log("Opção inválida.");
            menu();
    }
}
menu();

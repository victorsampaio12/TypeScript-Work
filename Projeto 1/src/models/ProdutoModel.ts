import { Produto } from "../interfaces/Produto";
import { CategoriaModel } from "./CategoriaModel";

export class ProdutoModel {
  private produtos: Produto[] = [];
  private idCounter = 1;

  constructor(private categoriaModel: CategoriaModel) {}

  criarProduto(nome: string, descricao: string, preco: number, quantidade: number, categoriaId: number): Produto | undefined {
    const categoria = this.categoriaModel.buscarCategoriaPorId(categoriaId);
    if (!categoria) {
      console.log("Categoria não encontrada!");
      return undefined;
    }

    const novoProduto: Produto = {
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

  listarProdutos(): Produto[] {
    return this.produtos;
  }

  buscarProdutoPorId(id: number): Produto | undefined {
    return this.produtos.find(produto => produto.id === id);
  }

  buscarProdutoPorNome(nome: string): Produto | undefined {
    return this.produtos.find(produto => produto.nome === nome);
  }

  buscarProdutoPorCategoria(categoriaId: number): Produto[] {
    return this.produtos.filter(produto => produto.categoriaId === categoriaId);
  }

  atualizarProduto(id: number, nome: string, descricao: string, preco: number, quantidade: number): Produto | undefined {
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

  removerProduto(id: number): boolean {
    const produtoIndex = this.produtos.findIndex(produto => produto.id === id);
    if (produtoIndex !== -1) {
      this.produtos.splice(produtoIndex, 1);
      return true;
    }
    return false;
  }
}

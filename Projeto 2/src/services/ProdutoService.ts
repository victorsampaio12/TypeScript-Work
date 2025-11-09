import { Produto } from "../models/Produto";
import { AppDataSource } from "../data-source";  // Importando a fonte de dados
import { Repository } from "typeorm";

export class ProdutoService {
  private produtoRepository: Repository<Produto>;

  constructor() {
    // Obtendo o repositório da entidade Produto
    this.produtoRepository = AppDataSource.getRepository(Produto);
  }

  // Método para criar um novo produto
  async criarProduto(nome: string, descricao: string, preco: number, quantidade: number, categoriaId: number) {
    const produto = this.produtoRepository.create({
      nome,
      descricao,
      preco,
      quantidade,
      categoria: { id: categoriaId } // Assumindo que Categoria é uma relação
    });

    return await this.produtoRepository.save(produto);
  }

  // Método para listar todos os produtos
  async listarProdutos() {
    return await this.produtoRepository.find();
  }

  // Método para excluir um produto
  async removerProduto(produtoId: number) {
    const produto = await this.produtoRepository.findOne({
      where: { id: produtoId }
    });

    if (produto) {
      await this.produtoRepository.remove(produto);
      return true;
    } else {
      return false;
    }
  }

  // Método para encontrar um produto
  async encontrarProduto(produtoId: number) {
    return await this.produtoRepository.findOne({
      where: { id: produtoId }
    });
  }
}

import { Categoria } from "../models/Categoria";
import { AppDataSource } from "../data-source";  // Importando a fonte de dados
import { Repository } from "typeorm";

export class CategoriaService {
  private categoriaRepository: Repository<Categoria>;

  constructor() {
    // Obtendo o repositório da entidade Categoria
    this.categoriaRepository = AppDataSource.getRepository(Categoria);
  }

  // Método para criar uma nova categoria
  async criarCategoria(nome: string, descricao: string) {
    const categoria = this.categoriaRepository.create({
      nome,
      descricao
    });

    return await this.categoriaRepository.save(categoria);
  }

  // Método para listar todas as categorias
  async listarCategorias() {
    return await this.categoriaRepository.find();
  }

  // Método para excluir uma categoria
  async removerCategoria(categoriaId: number) {
    const categoria = await this.categoriaRepository.findOne({
      where: { id: categoriaId }
    });

    if (categoria) {
      await this.categoriaRepository.remove(categoria);
      return true;
    } else {
      return false;
    }
  }

  // Método para encontrar uma categoria
  async encontrarCategoria(categoriaId: number) {
    return await this.categoriaRepository.findOne({
      where: { id: categoriaId }
    });
  }
}

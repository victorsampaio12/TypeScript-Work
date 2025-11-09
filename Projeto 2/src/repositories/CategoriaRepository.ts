import { getRepository } from 'typeorm';
import { Categoria } from '../models/Categoria';

export class CategoriaRepository {
  private categoriaRepo = getRepository(Categoria);

  // Função para excluir uma categoria
  async delete(id: number): Promise<void> {
    await this.categoriaRepo.delete(id);
  }
}

import { getRepository } from 'typeorm';
import { Produto } from '../models/Produto';

export class ProdutoRepository {
  private produtoRepo = getRepository(Produto);

  // Função para excluir um produto
  async delete(id: number): Promise<void> {
    await this.produtoRepo.delete(id);
  }
}

import { Categoria } from "../interfaces/Categoria";

export class CategoriaModel {
  private categorias: Categoria[] = [];
  private idCounter = 1;

  criarCategoria(nome: string, descricao: string): Categoria {
    const novaCategoria: Categoria = {
      id: this.idCounter++,
      nome,
      descricao,
      dataCriacao: new Date(),
    };
    this.categorias.push(novaCategoria);
    return novaCategoria;
  }

  listarCategorias(): Categoria[] {
    return this.categorias;
  }

  buscarCategoriaPorId(id: number): Categoria | undefined {
    return this.categorias.find(categoria => categoria.id === id);
  }

  buscarCategoriaPorNome(nome: string): Categoria | undefined {
    return this.categorias.find(categoria => categoria.nome === nome);
  }

  atualizarCategoria(id: number, nome: string, descricao: string): Categoria | undefined {
    const categoria = this.buscarCategoriaPorId(id);
    if (categoria) {
      categoria.nome = nome;
      categoria.descricao = descricao;
      return categoria;
    }
    return undefined;
  }

  removerCategoria(id: number): boolean {
    const categoriaIndex = this.categorias.findIndex(categoria => categoria.id === id);
    if (categoriaIndex !== -1) {
      this.categorias.splice(categoriaIndex, 1);
      return true;
    }
    return false;
  }
}

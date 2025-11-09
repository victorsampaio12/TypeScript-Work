import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Produto } from "./Produto";

@Entity()
export class Categoria {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column("varchar") // Defina explicitamente o tipo da coluna
  nome: string;

  @Column("varchar") // Defina explicitamente o tipo da coluna
  descricao: string;

  @OneToMany(() => Produto, (produto) => produto.categoria)
  produtos!: Produto[];

  constructor(nome: string, descricao: string) {
    this.nome = nome;
    this.descricao = descricao;
  }
}

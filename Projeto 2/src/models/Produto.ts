import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Categoria } from "./Categoria";

@Entity()
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  nome: string;

  @Column({ type: "text" })
  descricao: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  preco: number;

  @Column({ type: "int" })
  quantidade: number;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  dataCriacao: Date;

  @Column({ type: "timestamp", nullable: true })
  dataAtualizacao: Date;

  @ManyToOne(() => Categoria, (categoria) => categoria.produtos)
  categoria: Categoria;
}

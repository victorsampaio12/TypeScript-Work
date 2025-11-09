import { DataSource } from "typeorm";
import { Produto } from "./models/Produto";
import { Categoria } from "./models/Categoria";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "#04062019",
  database: "produto_categoria",
  synchronize: false,  // Sincronizar automaticamente
  logging: true,
  entities: [Produto, Categoria],
});

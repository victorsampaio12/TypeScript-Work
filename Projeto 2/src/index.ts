import "reflect-metadata";  // Adiciona reflect-metadata
import { AppDataSource } from "./data-source";  // Conexão com o banco de dados
import { ProdutoService } from "./services/ProdutoService";  // Serviço de Produto
import { CategoriaService } from "./services/CategoriaService";  // Serviço de Categoria
import inquirer from "inquirer";  // Pacote para prompts interativos

// Inicializar a conexão com o banco de dados
AppDataSource.initialize()
  .then(async () => {
    console.log("Conexão com o banco de dados estabelecida com sucesso!");

    // Criar instâncias dos serviços
    const categoriaService = new CategoriaService();
    const produtoService = new ProdutoService();

    // Função para criar categoria
    async function criarCategoria() {
      try {
        const resposta = await inquirer.prompt([
          {
            type: 'input',
            name: 'nome',
            message: 'Digite o nome da categoria:'
          },
          {
            type: 'input',
            name: 'descricao',
            message: 'Digite a descrição da categoria:'
          }
        ]);
        
        const categoria = await categoriaService.criarCategoria(resposta.nome, resposta.descricao);
        console.log("Categoria criada:", categoria);
      } catch (error) {
        console.error("Erro ao criar categoria:", error);
      }
    }

    // Função para criar produto
    async function criarProduto() {
      try {
        const categorias = await categoriaService.listarCategorias();
        const categoriaChoices = categorias.map((cat) => ({
          name: cat.nome,
          value: cat.id
        }));

        const resposta = await inquirer.prompt([
          {
            type: 'input',
            name: 'nome',
            message: 'Digite o nome do produto:'
          },
          {
            type: 'input',
            name: 'descricao',
            message: 'Digite a descrição do produto:'
          },
          {
            type: 'input',
            name: 'preco',
            message: 'Digite o preço do produto:'
          },
          {
            type: 'input',
            name: 'quantidade',
            message: 'Digite a quantidade em estoque do produto:'
          },
          {
            type: 'list',
            name: 'categoria',
            message: 'Escolha a categoria do produto:',
            choices: categoriaChoices
          }
        ]);

        const produto = await produtoService.criarProduto(
          resposta.nome,
          resposta.descricao,
          parseFloat(resposta.preco),
          parseInt(resposta.quantidade),
          resposta.categoria
        );
        console.log("Produto criado:", produto);
      } catch (error) {
        console.error("Erro ao criar produto:", error);
      }
    }

    // Função para listar categorias
    async function listarCategorias() {
      try {
        const categorias = await categoriaService.listarCategorias();
        console.log("Categorias:", categorias);
      } catch (error) {
        console.error("Erro ao listar categorias:", error);
      }
    }

    // Função para listar produtos
    async function listarProdutos() {
      try {
        const produtos = await produtoService.listarProdutos();
        console.log("Produtos:", produtos);
      } catch (error) {
        console.error("Erro ao listar produtos:", error);
      }
    }

    // Função para excluir categoria
    async function excluirCategoria() {
      try {
        const categorias = await categoriaService.listarCategorias();
        const categoriaChoices = categorias.map((cat) => ({
          name: cat.nome,
          value: cat.id
        }));

        const resposta = await inquirer.prompt([
          {
            type: 'list',
            name: 'categoriaId',
            message: 'Escolha a categoria que deseja excluir:',
            choices: categoriaChoices
          }
        ]);

        const sucesso = await categoriaService.removerCategoria(resposta.categoriaId);
        if (sucesso) {
          console.log("Categoria excluída com sucesso!");
        } else {
          console.log("Erro ao excluir categoria.");
        }
      } catch (error) {
        console.error("Erro ao excluir categoria:", error);
      }
    }

    // Função para excluir produto
    async function excluirProduto() {
      try {
        const produtos = await produtoService.listarProdutos();
        const produtoChoices = produtos.map((prod) => ({
          name: `${prod.nome} - ${prod.preco}`,
          value: prod.id
        }));

        const resposta = await inquirer.prompt([
          {
            type: 'list',
            name: 'produtoId',
            message: 'Escolha o produto que deseja excluir:',
            choices: produtoChoices
          }
        ]);

        const sucesso = await produtoService.removerProduto(resposta.produtoId);
        if (sucesso) {
          console.log("Produto excluído com sucesso!");
        } else {
          console.log("Erro ao excluir produto.");
        }
      } catch (error) {
        console.error("Erro ao excluir produto:", error);
      }
    }

    // Menu interativo
    async function exibirMenu() {
      const resposta = await inquirer.prompt([
        {
          type: 'list',
          name: 'acao',
          message: 'O que você deseja fazer?',
          choices: [
            'Criar Categoria',
            'Criar Produto',
            'Listar Categorias',
            'Listar Produtos',
            'Excluir Categoria',
            'Excluir Produto',
            'Sair'
          ]
        }
      ]);

      switch (resposta.acao) {
        case 'Criar Categoria':
          await criarCategoria();
          break;
        case 'Criar Produto':
          await criarProduto();
          break;
        case 'Listar Categorias':
          await listarCategorias();
          break;
        case 'Listar Produtos':
          await listarProdutos();
          break;
        case 'Excluir Categoria':
          await excluirCategoria();
          break;
        case 'Excluir Produto':
          await excluirProduto();
          break;
        case 'Sair':
          console.log('Saindo...');
          process.exit(0); // Finaliza o processo
          break;
        default:
          console.log('Opção inválida!');
          break;
      }

      // Após cada operação, exibe o menu novamente
      exibirMenu();
    }

    // Exibe o menu inicial
    exibirMenu();

  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco de dados", error);
  });

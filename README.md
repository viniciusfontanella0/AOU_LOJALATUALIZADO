# API da Loja

Trabalho de Programação Orientada a Objetos do professor William Barrilli. A API usa Node.js 22, Express, SQLite nativo (`node:sqlite`), bcryptjs e JWT. O servidor registra as rotas, os controllers tratam HTTP, a camada Logic coordena os casos de uso, os Models validam as entidades e os Repositories acessam o SQLite.

## Executar localmente

Use Node.js 22.13.0 ou uma versão 22.x posterior. Execute os comandos na pasta que contém o `package.json`.

1. Instale as dependências com `npm ci`.
2. Copie `.env.example` para `.env` e preencha `JWT_SECRET` com um valor aleatório privado. Para gerar um valor localmente, use `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
3. Execute `npm start` e consulte `http://localhost:3000/status`. Use `npm run dev` para reiniciar automaticamente ao editar.
4. Execute `npm run lint` e `npm test`. Os testes usam uma porta temporária, um SQLite em memória e um arquivo SQLite temporário para verificar a migração.

O SQLite usa `loja_nova.db` na raiz da API por padrão. Use `DB_PATH` para escolher outro caminho, com o diretório pai disponível. A API cria o esquema e carrega os produtos iniciais ao criar a tabela de produtos pela primeira vez. Ao abrir um banco antigo, a API adiciona a coluna `admin` se ela estiver ausente.

## Autenticação e rotas

Cadastre um usuário com `POST /usuarios` e envie `nome`, `email` e `senha` no JSON. A senha precisa ter pelo menos seis caracteres e é armazenada como hash. Envie `email` e `senha` a `POST /login` para receber `token` e `usuario`. O JWT dura uma hora. Nas rotas protegidas, envie `Authorization: Bearer <token>`. Para enviar JSON, use `Content-Type: application/json`.

| Método | Rota | Acesso e finalidade |
| --- | --- | --- |
| GET | `/`, `/status` | Público. Verifica disponibilidade |
| POST | `/usuarios`, `/login` | Público. Cadastro e login |
| GET | `/produtos`, `/produtos/:id` | Autenticado. Catálogo e detalhes. A listagem aceita `categoria` e `busca` |
| GET | `/categorias`, `/formas-pagamento` | Autenticado. Listas de opções |
| GET | `/carrinho` | Autenticado. Consulta o próprio carrinho |
| POST | `/carrinho/itens` | Autenticado. Adiciona um item |
| PUT | `/carrinho/itens/:produtoId` | Autenticado. Atualiza a quantidade |
| DELETE | `/carrinho/itens/:produtoId`, `/carrinho` | Autenticado. Remove um item ou esvazia o carrinho |
| POST | `/compras` | Autenticado. Finaliza a compra |
| GET | `/compras`, `/compras/:id` | Autenticado. Consulta o próprio histórico ou uma compra |
| POST | `/produtos` | Administrador. Cria um produto |
| PUT, DELETE | `/produtos/:id` | Administrador. Atualiza ou exclui um produto |

Para adicionar um item, envie `{"produtoId":1,"quantidade":2}`. Para atualizar sua quantidade, envie `{"quantidade":3}`. O carrinho retorna `usuarioId`, `itens` (com `produtoId`), `quantidadeTotal` e `total`.

Para concluir a compra, envie `{"formaPagamento":"pix"}`. As opções cadastradas são `pix`, `cartao` e `boleto`. A compra registra os itens, baixa o estoque e esvazia o carrinho na mesma transação. A resposta inclui `usuarioId`, `quantidadeTotal`, `formaPagamento` e `criadaEm` em ISO 8601. Os campos `preco`, `subtotal` e `total` são inteiros em centavos.

Para criar ou atualizar um produto, envie `nome`, `descricao`, `preco`, `categoria` (ID retornado por `GET /categorias`), `estoque` e `imagem`. A API impede excluir um produto presente em um carrinho.

### Conta administrativa

Cadastre a conta pela API. No SQLite usado pela instância, um operador com acesso ao banco deve autorizar a conta pelo e-mail. Por exemplo, execute a instrução abaixo em um cliente SQLite, substituindo o e-mail pelo da conta cadastrada.

```sql
UPDATE usuarios SET admin = 1 WHERE email = 'admin@example.com';
```

O cadastro público sempre cria usuários comuns. A API consulta a permissão atual no banco em cada operação administrativa. O retorno é `401` quando o token está ausente ou inválido e `403` quando a conta autenticada não tem permissão.

## GitHub e Render

1. Envie o código e o lockfile para o GitHub. Confira a lista de arquivos do commit. O `.gitignore` exclui `.env`, bancos `.db` e arquivos auxiliares do SQLite, e permite versionar `.env.example`.
2. No Render, crie um **Web Service** com runtime **Node** e conecte o repositório. Se a estrutura com a pasta externa for mantida no GitHub, configure **Root Directory** como `API_LOJALATUALIZADO-main`. Se `package.json` estiver na raiz do repositório, use a raiz padrão.
3. Configure **Build Command** como `npm ci`, **Start Command** como `npm start` e **Health Check Path** como `/status`. O `package.json` restringe o Node à versão 22 e a API usa a variável `PORT` fornecida pelo Render.
4. Defina `JWT_SECRET` nas variáveis de ambiente do serviço com um valor aleatório privado.
5. Para manter os dados entre reinícios e deploys, anexe um disco persistente em `/var/data` e defina `DB_PATH=/var/data/loja_nova.db`. O disco persistente exige um serviço pago. Sem disco, o SQLite do serviço fica no sistema de arquivos efêmero.
6. Depois do deploy, consulte `/status`, cadastre uma conta e teste o login na URL do serviço.

[Guia de deploy do Express](https://render.com/docs/deploy-node-express-app) · [Versões do Node](https://render.com/docs/node-version) · [Discos persistentes](https://render.com/docs/disks)

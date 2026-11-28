
-- Banco da Loja: tabelas e dados iniciais.
-- Roda sempre que a API inicia (veja src/database/conexao.js).
-- CREATE TABLE IF NOT EXISTS não apaga o que já existe, e INSERT OR IGNORE
-- não duplica os dados: se o id já existir, a linha é ignorada.
-- O catálogo inicial é carregado separadamente quando a tabela produtos é criada.
-- Preços em CENTAVOS: 4990 = R$ 49,90.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL,
  admin INTEGER NOT NULL DEFAULT 0 CHECK (admin IN (0, 1))
);

CREATE TABLE IF NOT EXISTS categorias (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS formas_pagamento (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  descricao TEXT NOT NULL,
  preco INTEGER NOT NULL CHECK (preco > 0),        -- centavos
  categoria TEXT NOT NULL REFERENCES categorias(id),
  estoque INTEGER NOT NULL CHECK (estoque >= 0),
  imagem TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS itens_carrinho (
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  produto_id INTEGER NOT NULL REFERENCES produtos(id),
  quantidade INTEGER NOT NULL CHECK (quantidade >= 1),
  PRIMARY KEY (usuario_id, produto_id)
);

CREATE TABLE IF NOT EXISTS compras (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  quantidade_total INTEGER NOT NULL,
  total INTEGER NOT NULL,                          -- centavos
  forma_pagamento TEXT NOT NULL REFERENCES formas_pagamento(id),
  status TEXT NOT NULL DEFAULT 'confirmada',
  criada_em TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS itens_compra (
  compra_id INTEGER NOT NULL REFERENCES compras(id),
  produto_id INTEGER NOT NULL,
  nome TEXT NOT NULL,            -- cópia do momento da compra
  preco INTEGER NOT NULL,        -- cópia do momento da compra
  imagem TEXT NOT NULL,
  quantidade INTEGER NOT NULL,
  PRIMARY KEY (compra_id, produto_id)
);

INSERT OR IGNORE INTO categorias (id, nome) VALUES
  ('eletronicos', 'Eletrônicos'),
  ('roupas', 'Roupas'),
  ('casa', 'Casa'),
  ('livros', 'Livros'),
  ('cervejas', 'Cervejas'),
  ('carnes', 'Carnes'),
  ('refrigerantes', 'Refrigerantes'),
  ('chocolates', 'Chocolates'),
  ('cachorro-quente', 'Cachorro-quente');

INSERT OR IGNORE INTO formas_pagamento (id, nome) VALUES
  ('pix', 'Pix'),
  ('cartao', 'Cartão de crédito'),
  ('boleto', 'Boleto');

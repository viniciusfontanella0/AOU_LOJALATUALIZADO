import banco from "../database/conexao.js";

export function buscarAdminPorId(id) {
  return banco.prepare(
    "SELECT admin FROM usuarios WHERE id = ?"
  ).get(id)?.admin === 1;
}

export function buscarPorEmail(email) {
  return banco.prepare(
    "SELECT * FROM usuarios WHERE email = ?"
  ).get(email);
}

export function criar({ nome, email, senha }) {
  const resultado = banco.prepare(
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)"
  ).run(nome, email, senha);

  return {
    id: Number(resultado.lastInsertRowid),
    nome,
    email
  };
}

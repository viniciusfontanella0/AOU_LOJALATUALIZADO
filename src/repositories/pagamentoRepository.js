import banco from "../database/conexao.js";

export function listarFormasPagamento() {
  return banco.prepare("SELECT * FROM formas_pagamento").all();
}
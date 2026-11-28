import * as pagamentoRepository from "../repositories/pagamentoRepository.js";

export function listarFormasPagamento() {
  return pagamentoRepository.listarFormasPagamento();
}
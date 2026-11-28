import * as formaPagamentoLogic from "../logic/formaPagamentoLogic.js";

export function listarFormasPagamento(request, response) {
  try {
    const formasPagamento = formaPagamentoLogic.listarFormasPagamento();

    return response.status(200).json(formasPagamento);
  } catch (error) {
    console.error(error);

    return response.status(500).json({
      erro: "Erro interno do servidor"
    });
  }
}
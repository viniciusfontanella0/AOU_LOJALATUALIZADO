export class Usuario {
  constructor({ nome, email, senha } = {}) {

    if (typeof nome !== "string" || nome.trim().length < 2) {
      const erro = new Error("O nome deve ter pelo menos 2 caracteres");
      erro.status = 400;
      throw erro;
    }

    if (typeof email !== "string" || !email.includes("@")) {
      const erro = new Error("Informe um e-mail válido");
      erro.status = 400;
      throw erro;
    }

    if (typeof senha !== "string" || senha.length < 6) {
      const erro = new Error("A senha deve ter pelo menos 6 caracteres");
      erro.status = 400;
      throw erro;
    }

    this.nome = nome.trim();
    this.email = email.trim().toLowerCase();
    this.senha = senha;
  }
}

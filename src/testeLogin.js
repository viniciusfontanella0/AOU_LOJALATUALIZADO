
import { cadastrar, login } from "./logic/usuarioLogic.js";

async function testar() {
  const email = `teste${Date.now()}@email.com`;

  const usuario = await cadastrar({
    nome: "João",
    email,
    senha: "123456"
  });

  console.log("Usuário cadastrado:", usuario);

  const resultado = await login({
    email,
    senha: "123456"
  });

  console.log("Login funcionando!");
  console.log("Usuário autenticado:", resultado.usuario);
  console.log("Token JWT gerado:", Boolean(resultado.token));
}

testar().catch(console.error);

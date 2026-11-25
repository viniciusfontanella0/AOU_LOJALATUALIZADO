
import { Usuario } from "./models/usuario.js";

const usuario = new Usuario({
  nome: "João",
  email: "joao@email.com",
  senha: "123456"
});

console.log("Usuário validado:");
console.log(usuario.nome);
console.log(usuario.email);

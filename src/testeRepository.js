import { buscarPorEmail } from "./repositories/usuarioRepository.js";

const usuario = buscarPorEmail("joao@email.com");

if (usuario) {
  console.log("Usuário encontrado:", usuario.nome);
} else {
  console.log("Usuário não encontrado no banco.");
}

console.log("Repository funcionando!");

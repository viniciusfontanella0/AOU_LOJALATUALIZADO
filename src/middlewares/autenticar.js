
import jwt from "jsonwebtoken";
import { buscarAdminPorId } from "../repositories/usuarioRepository.js";

export function autenticar(request, response, next) {
  const [tipo, token] = (request.headers.authorization ?? "").split(" ");

  if (tipo !== "Bearer" || !token) {
    return response.status(401).json({
      erro: "Faça login para continuar."
    });
  }

  try {
    request.usuario = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"]
    });
    if (!Number.isSafeInteger(request.usuario?.id) || request.usuario.id <= 0) {
      throw new Error("Usuário inválido");
    }
  } catch {
    return response.status(401).json({
      erro: "Sessão expirada. Faça login de novo."
    });
  }
  return next();
}

export function exigirAdmin(request, response, next) {
  if (!buscarAdminPorId(request.usuario.id)) {
    return response.status(403).json({ erro: "Acesso restrito a administradores." });
  }
  return next();
}

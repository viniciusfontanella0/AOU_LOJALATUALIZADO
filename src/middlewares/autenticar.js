
import jwt from "jsonwebtoken";

export function autenticar(request, response, next) {
  const [tipo, token] = (request.headers.authorization ?? "").split(" ");

  if (tipo !== "Bearer" || !token) {
    return response.status(401).json({
      erro: "Faça login para continuar."
    });
  }

  try {
    request.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return response.status(401).json({
      erro: "Sessão expirada. Faça login de novo."
    });
  }
}

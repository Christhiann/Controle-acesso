import jwt from "jsonwebtoken";

export function autenticar(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json("Sem token");

  try {
    req.user = jwt.verify(token, "SEGREDO_SUPER_SECRETO");
    next();
  } catch {
    res.status(401).json("Token inválido");
  }
}

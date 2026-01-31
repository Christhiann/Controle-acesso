export function nivelMinimo(nivel) {
  return (req, res, next) => {
    if (req.user.nivel < nivel) {
      return res.status(403).json("Acesso negado");
    }
    next();
  };
}

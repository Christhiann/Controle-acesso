import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

// "senha para acessar os niveis"
const usuarios = [
  { id: 1, email: "nivel1@gmail.com", senha: "123", nivel: 1 },// esse so pode visualizar

  { id: 2, email: "nivel2@gmail.com", senha: "123", nivel: 2 } // esse pode tudo
];

router.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const user = usuarios.find(
    u => u.email === email && u.senha === senha
  );

  if (!user) return res.status(401).json("Login inválido");

  const token = jwt.sign(
    { id: user.id, nivel: user.nivel },
    "SEGREDO_SUPER_SECRETO",
    { expiresIn: "1h" }
  );

  res.json({ token, nivel: user.nivel });
});

export default router;

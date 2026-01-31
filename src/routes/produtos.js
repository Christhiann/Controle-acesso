import express from "express";
import { autenticar } from "../middlewares/auth.js";
import { nivelMinimo } from "../middlewares/nivel.js";

const router = express.Router();

// "Banco" em memória
let produtos = [
  { id: 1, nome: "Arroz" },
  { id: 2, nome: "Feijão" }
];

// VISUALIZAR (nível 1 e 2)
router.get("/", autenticar, nivelMinimo(1), (req, res) => {
  res.json(produtos);
});

// ADICIONAR (nível 2)
router.post("/", autenticar, nivelMinimo(2), (req, res) => {
  const novo = {
    id: Date.now(),
    nome: req.body.nome
  };
  produtos.push(novo);
  res.json(novo);
});

// EDITAR (nível 2)
router.put("/:id", autenticar, nivelMinimo(2), (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id);
  produto.nome = req.body.nome;
  res.json(produto);
});

// REMOVER (nível 2)
router.delete("/:id", autenticar, nivelMinimo(2), (req, res) => {
  produtos = produtos.filter(p => p.id != req.params.id);
  res.json("Produto removido");
});

export default router;


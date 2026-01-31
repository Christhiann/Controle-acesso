import express from "express";
import cors from "cors";

import produtosRoutes from "./routes/produtos.js";
import authRoutes from "./routes/auth.js";

const app = express();

// 👇 ISSO RESOLVE O CORS
app.use(cors());

// 👇 Permite JSON no body
app.use(express.json());

app.use("/produtos", produtosRoutes);
app.use("/auth", authRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});

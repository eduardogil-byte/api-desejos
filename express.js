import { buscarTodos, deletar, editar, salvar } from "./crud.js";
import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    let todos = await buscarTodos();
    res.send(todos);
  } catch (e) {
    res.status(500).send("Erro ao buscar dados");
  }
});

app.post("/salvar", async (req, res) => {
  const { nome, descricao } = req.body;
  try {
    await salvar(nome, descricao);
    res.status(200).send("Salvou");
  } catch (e) {
    res.status(500).send("erro ao salvar");
  }
});

app.delete("/deletar/:id", async (req, res) => {
  const id = req.params.id;

  try {
    await deletar(id);
    res.status(200).send("Deletou");
  } catch (e) {
    console.error(e);
    res.status(500).send("Erro ao deletar");
  }
});

app.put("/atualizar", async (req, res) => {
  const { id, nome, descricao } = req.body;
  try {
    await editar(id, nome, descricao);
    res.status(200).send("Editou");
  } catch (e) {
    console.error(e);
    res.status(500).send("erro ao editar");
  }
});

app.listen(port, () => {
  console.log("Servidor rodando em http://localhost:" + port);
});

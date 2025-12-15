require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const { buscarRecetas, detalleReceta } = require("./src/recipe");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Endpoints de recetas
app.get("/api/recetas", async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Falta búsqueda" });

  try {
    const recetas = await buscarRecetas(q);
    res.json(recetas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error buscando recetas" });
  }
});

app.get("/api/recetas/:id", async (req, res) => {
  try {
    const receta = await detalleReceta(req.params.id);
    res.json(receta);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error cargando receta" });
  }
});

app.listen(PORT, () =>
  console.log(`Servidor activo en http://localhost:${PORT}`)
);

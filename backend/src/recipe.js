const { fetch } = require("undici"); // para Node 24+
const API_KEY = process.env.RECIPE_API_KEY;

async function buscarRecetas(query) {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=10&apiKey=${API_KEY}`
  );
  const data = await res.json();

  return data.results.map((r) => ({
    id: r.id,
    title: r.title,
    image: r.image,
  }));
}

async function detalleReceta(id) {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
  );
  const r = await res.json();

  return {
    title: r.title,
    image: r.image,
    ingredients: r.extendedIngredients.map((i) => i.original),
    instructions:
      r.instructions?.replace(/<[^>]*>?/gm, "") ||
      "Instrucciones no disponibles",
  };
}

module.exports = { buscarRecetas, detalleReceta };

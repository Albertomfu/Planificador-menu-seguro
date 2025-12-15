// =============================
// Planificador de Menús - app.js
// Frontend conectado al BACKEND
// =============================

// -----------------------------
// VARIABLES GLOBALES
// -----------------------------
let draggedIngredient = null;

// -----------------------------
// INGREDIENTES (Drag & Drop)
// -----------------------------

document.getElementById("add-ingredient-btn").addEventListener("click", () => {
  const input = document.getElementById("ingredient-input");
  const value = input.value.trim();

  if (!value) {
    alert("Por favor, ingresa un ingrediente.");
    return;
  }

  const li = document.createElement("li");
  li.textContent = value;
  li.draggable = true;
  li.classList.add("ingredient-item");

  li.addEventListener("dragstart", handleDragStart);
  li.addEventListener("dragend", handleDragEnd);

  document.getElementById("ingredient-list").appendChild(li);
  input.value = "";
});

function handleDragStart(e) {
  draggedIngredient = e.target;
  e.dataTransfer.setData("text/plain", draggedIngredient.textContent);
  setTimeout(() => (draggedIngredient.style.display = "none"), 0);
}

function handleDragEnd() {
  setTimeout(() => (draggedIngredient.style.display = "block"), 0);
  draggedIngredient = null;
}

// -----------------------------
// CALENDARIO
// -----------------------------

document.querySelectorAll(".dropzone").forEach((zone) => {
  let clickTimer = null;

  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("drag-over");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("drag-over");
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("drag-over");

    const text = e.dataTransfer.getData("text/plain");
    if (!text) return;

    const item = document.createElement("div");
    item.textContent = text;
    item.classList.add("dropped-item");
    zone.appendChild(item);
  });

  zone.addEventListener("click", (e) => {
    if (!e.target.classList.contains("dropped-item")) return;

    clickTimer = setTimeout(() => {
      if (confirm("¿Eliminar ingrediente del calendario?")) {
        e.target.remove();
      }
    }, 250);
  });

  zone.addEventListener("dblclick", (e) => {
    if (!e.target.classList.contains("dropped-item")) return;

    clearTimeout(clickTimer);
    const nuevoTexto = prompt("Editar ingrediente:", e.target.textContent);
    if (nuevoTexto && nuevoTexto.trim()) {
      e.target.textContent = nuevoTexto.trim();
    }
  });
});

// -----------------------------
// RECETAS (DESDE BACKEND)
// -----------------------------

const recipeInput = document.getElementById("recipe-input");
const searchRecipeBtn = document.getElementById("search-recipe-btn");
const recipeResults = document.getElementById("recipe-results");

searchRecipeBtn.addEventListener("click", () => {
  const query = recipeInput.value.trim();
  if (!query) {
    recipeResults.innerHTML = "<p>Introduce un término de búsqueda.</p>";
    return;
  }
  buscarRecetas(query);
});

async function buscarRecetas(query) {
  try {
    recipeResults.innerHTML = "<p>Cargando recetas...</p>";

    const res = await fetch(`/api/recetas?q=${encodeURIComponent(query)}`);
    const recetas = await res.json();

    if (!recetas.length) {
      recipeResults.innerHTML = "<p>No se encontraron recetas.</p>";
      return;
    }

    mostrarRecetas(recetas);
  } catch (error) {
    console.error(error);
    recipeResults.innerHTML = "<p>Error al cargar recetas.</p>";
  }
}

function mostrarRecetas(recetas) {
  recipeResults.innerHTML = "";

  recetas.forEach((receta) => {
    const card = document.createElement("div");
    card.classList.add("recipe-item");

    card.innerHTML = `
      <img src="${receta.image}" alt="${receta.title}">
      <h3>${receta.title}</h3>
      <button>Ver más</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      cargarDetalleReceta(receta.id);
    });

    recipeResults.appendChild(card);
  });
}

async function cargarDetalleReceta(id) {
  try {
    const res = await fetch(`/api/recetas/${id}`);
    const receta = await res.json();
    mostrarDetalleReceta(receta);
  } catch (error) {
    console.error(error);
  }
}

function mostrarDetalleReceta(receta) {
  const modal = document.getElementById("recipe-modal");
  const modalDetails = document.getElementById("modal-details");

  modalDetails.innerHTML = `
    <h2>${receta.title}</h2>
    <img src="${receta.image}">
    <h3>Ingredientes</h3>
    <ul>${receta.ingredients.map((i) => `<li>${i}</li>`).join("")}</ul>
    <h3>Instrucciones</h3>
    <p>${receta.instructions}</p>
  `;

  modal.classList.remove("hidden");

  document.querySelector(".close-btn").onclick = () =>
    modal.classList.add("hidden");

  modal.onclick = (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  };
}

// -----------------------------
// LISTA DE LA COMPRA
// -----------------------------

const generateListBtn = document.getElementById("generate-list-btn");
const exportPdfBtn = document.getElementById("export-pdf-btn");
const sendEmailBtn = document.getElementById("send-email-btn");
const shoppingListContent = document.getElementById("shopping-list-content");

const availableIngredients = ["tomate", "cebolla", "pollo"];

generateListBtn.addEventListener("click", () => {
  const usados = [...document.querySelectorAll(".dropped-item")]
    .map((el) => el.textContent.toLowerCase())
    .filter(Boolean);

  const faltantes = usados.filter((i) => !availableIngredients.includes(i));

  if (!faltantes.length) {
    shoppingListContent.innerHTML = "<p>Tienes todos los ingredientes.</p>";
    return;
  }

  shoppingListContent.innerHTML = `
    <h3>Ingredientes faltantes</h3>
    <ul>${faltantes.map((i) => `<li>${i}</li>`).join("")}</ul>
  `;
});

exportPdfBtn.addEventListener("click", () => {
  if (!shoppingListContent.innerHTML.trim()) {
    alert("Genera la lista primero");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.html(shoppingListContent, {
    callback: () => doc.save("lista_compras.pdf"),
    x: 10,
    y: 10,
  });
});

sendEmailBtn.addEventListener("click", async () => {
  const contenido = shoppingListContent.textContent.trim();

  if (!contenido) {
    alert("Genera la lista antes de enviar");
    return;
  }

  try {
    const res = await fetch("/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: "destinatario@gmail.com",
        subject: "Lista de Compras - Planificador de Menús",
        text: contenido,
      }),
    });

    alert(await res.text());
  } catch {
    alert("Error al enviar el correo");
  }
});

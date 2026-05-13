// Helpers de salida, validacion y conversion usados por los ejercicios.
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setOutput(id, title, body) {
  const output = document.getElementById(id);
  output.innerHTML = "<h3>" + escapeHtml(title) + "</h3>" + body;
}

function code(value) {
  return "<code>" + escapeHtml(JSON.stringify(value)) + "</code>";
}

function paragraph(label, value) {
  const content = typeof value === "string" && value.startsWith("<code>") ? value : escapeHtml(value);
  return "<p><strong>" + escapeHtml(label) + ":</strong> " + content + "</p>";
}

function list(label, items) {
  if (!items.length) {
    return "<p><strong>" + escapeHtml(label) + ":</strong> sin elementos.</p>";
  }

  return "<div class=\"result-block\"><strong>" + escapeHtml(label) + ":</strong><ul>" + items.map(function (item) {
    return "<li>" + escapeHtml(item) + "</li>";
  }).join("") + "</ul></div>";
}

function chips(label, items) {
  if (!items.length) {
    return "<p><strong>" + escapeHtml(label) + ":</strong> sin elementos.</p>";
  }

  return "<div class=\"result-block\"><strong>" + escapeHtml(label) + ":</strong><ul class=\"token-list\">" + items.map(function (item) {
    return "<li>" + escapeHtml(item) + "</li>";
  }).join("") + "</ul></div>";
}

function normalizeWords(raw) {
  return raw
    .split(",")
    .map(function (item) {
      return item.trim();
    })
    .filter(Boolean);
}

function normalizeNumbers(raw) {
  const values = raw
    .split(",")
    .map(function (item) {
      return item.trim();
    })
    .filter(Boolean);

  if (!values.length || values.some(function (item) { return !/^-?\d+(\.\d+)?$/.test(item); })) {
    return [];
  }

  return values.map(Number);
}

function alphaText(value) {
  return /^[A-Za-z ]+$/.test(value.trim());
}

// Estos arrays se modifican paso a paso para que pop() tenga efecto visible.
const animals = [];
const products = [];
const stackItems = [];

function renderAnimals(message) {
  setOutput("output-1", "Animales con pop()", (message ? "<p><strong>Estado:</strong> " + message + "</p>" : "") + paragraph("Array actual", code(animals)));
}

function renderProducts(message) {
  setOutput("output-2", "Compras con pop()", (message ? "<p><strong>Estado:</strong> " + message + "</p>" : "") + paragraph("Array actual", code(products)));
}

function renderStack(message, removed) {
  let body = "";
  if (message) {
    body += "<p><strong>Estado:</strong> " + message + "</p>";
  }
  if (removed && removed.length) {
    body += list("Elementos retirados", removed);
  }
  body += paragraph("Array actual", code(stackItems));
  setOutput("output-3", "Vaciar con while + pop()", body);
}

document.getElementById("add-animal").addEventListener("click", function () {
  const input = document.getElementById("animal-input");
  const value = input.value.trim();
  if (!value || !alphaText(value)) {
    renderAnimals("Ingresa un animal valido usando letras y espacios.");
    return;
  }
  animals.push(value);
  input.value = "";
  renderAnimals("Animal agregado al final.");
});

document.getElementById("remove-animal").addEventListener("click", function () {
  if (!animals.length) {
    renderAnimals("No hay animales para quitar.");
    return;
  }
  const removed = animals.pop();
  renderAnimals("Se elimino el ultimo animal: " + removed + ".");
});

document.getElementById("add-product").addEventListener("click", function () {
  const input = document.getElementById("product-input");
  const value = input.value.trim();
  if (!value || !alphaText(value)) {
    renderProducts("Ingresa un producto valido usando letras y espacios.");
    return;
  }
  products.push(value);
  input.value = "";
  renderProducts("Producto agregado al final.");
});

document.getElementById("remove-product").addEventListener("click", function () {
  if (!products.length) {
    renderProducts("No hay productos para quitar.");
    return;
  }
  const removed = products.pop();
  renderProducts("Producto eliminado: " + removed + ".");
});

document.getElementById("add-stack-item").addEventListener("click", function () {
  const input = document.getElementById("stack-input");
  const value = input.value.trim();
  if (!value) {
    renderStack("Escribe un dato antes de agregar.");
    return;
  }
  stackItems.push(value);
  input.value = "";
  renderStack("Dato agregado al array.");
});

document.getElementById("empty-stack").addEventListener("click", function () {
  if (!stackItems.length) {
    renderStack("El array ya esta vacio.");
    return;
  }
  const removed = [];
  while (stackItems.length > 0) {
    removed.push(stackItems.pop());
  }
  renderStack("El array se vacio usando while y pop().", removed);
});


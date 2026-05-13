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

// slice() siempre genera copias y deja intacto el array original.
document.getElementById("copy-first-three").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("slice-numbers").value);
  if (numbers.length < 3) {
    setOutput("output-1", "Primeros tres con slice()", "<p class=\"text-danger mb-0\">Ingresa al menos tres numeros separados por coma.</p>");
    return;
  }
  const copy = numbers.slice(0, 3);
  setOutput("output-1", "Primeros tres con slice()", paragraph("Array original", code(numbers)) + paragraph("Copia parcial", code(copy)));
});

document.getElementById("copy-middle-movies").addEventListener("click", function () {
  const movies = normalizeWords(document.getElementById("slice-movies").value);
  if (movies.length < 4) {
    setOutput("output-2", "Peliculas con slice()", "<p class=\"text-danger mb-0\">Ingresa al menos cuatro peliculas separadas por coma.</p>");
    return;
  }
  const copy = movies.slice(1, 4);
  setOutput("output-2", "Peliculas con slice()", paragraph("Array original", code(movies)) + paragraph("Copia parcial", code(copy)));
});

document.getElementById("copy-last-three").addEventListener("click", function () {
  const items = normalizeWords(document.getElementById("slice-last").value);
  if (items.length < 3) {
    setOutput("output-3", "Ultimos tres con slice()", "<p class=\"text-danger mb-0\">Ingresa al menos tres elementos separados por coma.</p>");
    return;
  }
  const copy = items.slice(-3);
  setOutput("output-3", "Ultimos tres con slice()", paragraph("Array original", code(items)) + paragraph("Nuevo array", code(copy)));
});


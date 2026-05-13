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

// indexOf() devuelve la posicion del valor buscado o -1 si no esta.
document.getElementById("find-dog").addEventListener("click", function () {
  const words = normalizeWords(document.getElementById("words-perro").value.toLowerCase());
  if (!words.length) {
    setOutput("output-1", "Buscar perro", "<p class=\"text-danger mb-0\">Ingresa palabras separadas por coma.</p>");
    return;
  }
  const index = words.indexOf("perro");
  const message = index >= 0 ? "perro se encontro en la posicion " + index + "." : "perro no aparece en el array.";
  setOutput("output-1", "Buscar perro", paragraph("Array actual", code(words)) + paragraph("Resultado", message));
});

document.getElementById("find-fifty").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("numbers-fifty").value);
  if (!numbers.length) {
    setOutput("output-2", "Buscar 50", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const index = numbers.indexOf(50);
  const message = index >= 0 ? "El numero 50 esta en la posicion " + index + "." : "El numero 50 no esta en el array.";
  setOutput("output-2", "Buscar 50", paragraph("Array actual", code(numbers)) + paragraph("Resultado", message));
});

document.getElementById("find-madrid").addEventListener("click", function () {
  const cities = normalizeWords(document.getElementById("cities-madrid").value);
  if (!cities.length) {
    setOutput("output-3", "Buscar Madrid", "<p class=\"text-danger mb-0\">Ingresa ciudades separadas por coma.</p>");
    return;
  }
  const normalizedCities = cities.map(function (city) {
    return city.toLowerCase();
  });
  const index = normalizedCities.indexOf("madrid");
  const message = index >= 0 ? "Madrid se encontro en la posicion " + index + "." : "Madrid no esta cargada en el array.";
  setOutput("output-3", "Buscar Madrid", paragraph("Array actual", code(cities)) + paragraph("Resultado", message));
});

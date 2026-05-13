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

// map() transforma cada elemento y devuelve un array nuevo sin tocar el original.
document.getElementById("triple-numbers").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("map-numbers").value);
  if (!numbers.length) {
    setOutput("output-1", "map() x3", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const mapped = numbers.map(function (number) {
    return number * 3;
  });
  setOutput("output-1", "map() x3", paragraph("Array original", code(numbers)) + paragraph("Nuevo array", code(mapped)));
});

document.getElementById("uppercase-names").addEventListener("click", function () {
  const names = normalizeWords(document.getElementById("map-names").value);
  if (!names.length) {
    setOutput("output-2", "map() en mayusculas", "<p class=\"text-danger mb-0\">Ingresa nombres separados por coma.</p>");
    return;
  }
  const mapped = names.map(function (name) {
    return name.toUpperCase();
  });
  setOutput("output-2", "map() en mayusculas", paragraph("Array original", code(names)) + paragraph("Nuevo array", code(mapped)));
});

document.getElementById("add-tax").addEventListener("click", function () {
  const prices = normalizeNumbers(document.getElementById("map-prices").value);
  if (!prices.length) {
    setOutput("output-3", "map() con IVA", "<p class=\"text-danger mb-0\">Ingresa precios separados por coma.</p>");
    return;
  }
  const mapped = prices.map(function (price) {
    return Number((price * 1.21).toFixed(2));
  });
  setOutput("output-3", "map() con IVA", paragraph("Precios base", code(prices)) + paragraph("Precios con IVA", code(mapped)));
});


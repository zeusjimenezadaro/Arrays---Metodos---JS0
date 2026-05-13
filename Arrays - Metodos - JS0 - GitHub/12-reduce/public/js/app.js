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

// Los precios se guardan como objetos para respetar el ejercicio de reduce() con { precio }.
const priceItems = [];

document.getElementById("sum-all").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("reduce-sum").value);
  if (!numbers.length) {
    setOutput("output-1", "reduce() suma", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const total = numbers.reduce(function (acc, number) {
    return acc + number;
  }, 0);
  setOutput("output-1", "reduce() suma", paragraph("Array original", code(numbers)) + paragraph("Total", String(total)));
});

document.getElementById("multiply-all").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("reduce-multiply").value);
  if (!numbers.length) {
    setOutput("output-2", "reduce() multiplicacion", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const total = numbers.reduce(function (acc, number) {
    return acc * number;
  }, 1);
  setOutput("output-2", "reduce() multiplicacion", paragraph("Array original", code(numbers)) + paragraph("Resultado", String(total)));
});

document.getElementById("add-price-item").addEventListener("click", function () {
  const input = document.getElementById("price-item");
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    setOutput("output-3", "Total de precios", "<p class=\"text-danger mb-0\">Ingresa un precio valido.</p>");
    return;
  }
  priceItems.push({ precio: value });
  setOutput("output-3", "Total de precios", paragraph("Precios cargados", String(priceItems.length)));
  input.value = "";
});

document.getElementById("sum-prices").addEventListener("click", function () {
  if (!priceItems.length) {
    setOutput("output-3", "Total de precios", "<p class=\"text-danger mb-0\">Todavia no cargaste precios.</p>");
    return;
  }
  const total = priceItems.reduce(function (acc, item) {
    return acc + item.precio;
  }, 0);
  const values = priceItems.map(function (item) {
    return item.precio;
  });
  setOutput("output-3", "Total de precios", paragraph("Array de objetos", code(priceItems)) + paragraph("Precios usados", code(values)) + paragraph("Total final", String(Number(total.toFixed(2)))));
});

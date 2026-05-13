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

// Este array evita duplicados antes de usar includes() para decidir si se agrega o no.
const uniqueNumbers = [];

document.getElementById("check-admin").addEventListener("click", function () {
  const roles = normalizeWords(document.getElementById("roles-input").value.toLowerCase());
  if (!roles.length) {
    setOutput("output-1", "includes('admin')", "<p class=\"text-danger mb-0\">Ingresa roles separados por coma.</p>");
    return;
  }
  const message = roles.includes("admin") ? "El array si contiene admin." : "El array no contiene admin.";
  setOutput("output-1", "includes('admin')", paragraph("Array actual", code(roles)) + paragraph("Resultado", message));
});

document.getElementById("check-green").addEventListener("click", function () {
  const colors = normalizeWords(document.getElementById("colors-input").value.toLowerCase());
  if (!colors.length) {
    setOutput("output-2", "includes('verde')", "<p class=\"text-danger mb-0\">Ingresa colores separados por coma.</p>");
    return;
  }
  const message = colors.includes("verde") ? "El color verde si existe en el array." : "El color verde no existe en el array.";
  setOutput("output-2", "includes('verde')", paragraph("Array actual", code(colors)) + paragraph("Resultado", message));
});

document.getElementById("safe-add-number").addEventListener("click", function () {
  const input = document.getElementById("safe-number-input");
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    setOutput("output-3", "Agregar si no existe", "<p class=\"text-danger mb-0\">Ingresa un numero valido.</p>");
    return;
  }
  if (uniqueNumbers.includes(value)) {
    setOutput("output-3", "Agregar si no existe", "<p class=\"text-danger mb-0\">Ese numero ya estaba cargado y no se volvio a agregar.</p>" + paragraph("Array actual", code(uniqueNumbers)));
    return;
  }
  uniqueNumbers.push(value);
  setOutput("output-3", "Agregar si no existe", paragraph("Array actual", code(uniqueNumbers)));
  input.value = "";
});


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

// Se mantienen estados independientes para ver como unshift() inserta al inicio.
const REQUIRED_COLORS = 3;
const colors = [];
const tasks = ["estudiar", "limpiar"];
const users = ["Bruno", "Lucia"];

document.getElementById("add-color").addEventListener("click", function () {
  const input = document.getElementById("color-input");
  const button = document.getElementById("add-color");
  const value = input.value.trim();
  if (colors.length >= REQUIRED_COLORS) {
    setOutput("output-1", "Colores con unshift()", paragraph("Estado", "Ya se agregaron los tres colores pedidos.") + paragraph("Array actual", code(colors)));
    return;
  }
  if (!value || !alphaText(value)) {
    setOutput("output-1", "Colores con unshift()", "<p class=\"text-danger mb-0\">Ingresa un color valido usando letras y espacios.</p>");
    return;
  }
  colors.unshift(value);
  input.value = "";
  if (colors.length === REQUIRED_COLORS) {
    input.disabled = true;
    button.disabled = true;
  }
  setOutput("output-1", "Colores con unshift()", paragraph("Array actual", code(colors)) + paragraph("Primer color", colors[0]) + paragraph("Cantidad", colors.length + " de " + REQUIRED_COLORS));
});

document.getElementById("add-task").addEventListener("click", function () {
  const input = document.getElementById("task-input");
  const value = input.value.trim();
  if (!value) {
    setOutput("output-2", "Tareas urgentes", "<p class=\"text-danger mb-0\">Escribe una tarea antes de agregarla.</p>");
    return;
  }
  tasks.unshift(value);
  setOutput("output-2", "Tareas urgentes", list("Orden actual", tasks));
  input.value = "";
});

document.getElementById("add-user").addEventListener("click", function () {
  const input = document.getElementById("user-input");
  const value = input.value.trim();
  if (!value || !alphaText(value)) {
    setOutput("output-3", "Usuarios conectados", "<p class=\"text-danger mb-0\">Ingresa un nombre valido usando letras y espacios.</p>");
    return;
  }
  users.unshift(value);
  setOutput("output-3", "Usuarios conectados", chips("Usuarios actuales", users));
  input.value = "";
});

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
function normalizeLetters(raw) {
  const letters = raw
    .split(",")
    .map(function (item) {
      return item.trim();
    })
    .filter(Boolean);

  if (!letters.length || letters.some(function (item) { return !/^[A-Za-z]$/.test(item); })) {
    return [];
  }

  return letters;
}

// Cada boton arma un array desde los inputs y luego aplica la variante de splice() pedida.
document.getElementById("splice-remove").addEventListener("click", function () {
  const array = normalizeLetters(document.getElementById("letters-array").value);
  if (array.length < 3) {
    setOutput("output-1", "Eliminar con splice()", "<p class=\"text-danger mb-0\">Ingresa al menos tres letras sueltas separadas por coma.</p>");
    return;
  }
  const copy = array.slice();
  const removed = copy.splice(1, 2);
  setOutput("output-1", "Eliminar con splice()", paragraph("Array original", code(array)) + list("Elementos eliminados", removed) + paragraph("Array final", code(copy)));
});

document.getElementById("splice-insert").addEventListener("click", function () {
  const array = normalizeWords(document.getElementById("names-array").value);
  const newName = document.getElementById("new-name").value.trim();
  if (array.length < 1 || !newName || !alphaText(newName)) {
    setOutput("output-2", "Insertar con splice()", "<p class=\"text-danger mb-0\">Ingresa nombres validos y un nuevo nombre sin caracteres especiales.</p>");
    return;
  }
  const copy = array.slice();
  copy.splice(1, 0, newName);
  setOutput("output-2", "Insertar con splice()", paragraph("Array original", code(array)) + paragraph("Array final", code(copy)));
});

document.getElementById("splice-replace").addEventListener("click", function () {
  const array = normalizeWords(document.getElementById("replace-array").value);
  const position = Number(document.getElementById("replace-position").value);
  const values = normalizeWords(document.getElementById("replace-values").value);
  if (!array.length || !Number.isInteger(position) || position < 0 || position > array.length - 2 || values.length !== 2) {
    setOutput("output-3", "Reemplazar con splice()", "<p class=\"text-danger mb-0\">Completa un array, una posicion donde existan dos elementos seguidos y exactamente dos valores nuevos.</p>");
    return;
  }
  const copy = array.slice();
  const removed = copy.splice(position, 2, values[0], values[1]);
  setOutput("output-3", "Reemplazar con splice()", paragraph("Array original", code(array)) + list("Elementos reemplazados", removed) + paragraph("Array final", code(copy)));
});

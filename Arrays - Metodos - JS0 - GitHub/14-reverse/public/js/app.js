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

// reverse() invierte el orden del array o del texto ya convertido en array.
document.getElementById("reverse-letter-list").addEventListener("click", function () {
  const letters = normalizeLetters(document.getElementById("reverse-letters").value);
  if (!letters.length) {
    setOutput("output-1", "reverse() letras", "<p class=\"text-danger mb-0\">Ingresa solo letras sueltas separadas por coma.</p>");
    return;
  }
  const reversed = letters.slice().reverse();
  setOutput("output-1", "reverse() letras", paragraph("Array original", code(letters)) + paragraph("Array invertido", code(reversed)));
});

document.getElementById("reverse-number-list").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("reverse-numbers").value);
  if (!numbers.length) {
    setOutput("output-2", "reverse() numeros", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const reversed = numbers.slice().reverse();
  setOutput("output-2", "reverse() numeros", paragraph("Array original", code(numbers)) + paragraph("Array invertido", code(reversed)));
});

document.getElementById("reverse-text-button").addEventListener("click", function () {
  const text = document.getElementById("reverse-text").value.trim();
  if (!text) {
    setOutput("output-3", "reverse() texto", "<p class=\"text-danger mb-0\">Escribe un texto antes de invertirlo.</p>");
    return;
  }
  const textArray = text.split("");
  const reversedArray = textArray.slice().reverse();
  const reversed = reversedArray.join("");
  setOutput("output-3", "reverse() texto", paragraph("Texto original", text) + paragraph("Array generado", code(textArray)) + paragraph("Array invertido", code(reversedArray)) + paragraph("Texto invertido", reversed));
});

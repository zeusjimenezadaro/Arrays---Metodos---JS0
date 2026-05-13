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

// Se acumulan personas para ordenarlas despues por edad con sort().
const sortPeople = [];

document.getElementById("sort-number-list").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("sort-numbers").value);
  if (!numbers.length) {
    setOutput("output-1", "sort() numeros", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const sorted = numbers.slice().sort(function (a, b) {
    return a - b;
  });
  setOutput("output-1", "sort() numeros", paragraph("Array original", code(numbers)) + paragraph("Array ordenado", code(sorted)));
});

document.getElementById("sort-word-list").addEventListener("click", function () {
  const words = normalizeWords(document.getElementById("sort-words").value);
  if (!words.length) {
    setOutput("output-2", "sort() palabras", "<p class=\"text-danger mb-0\">Ingresa palabras separadas por coma.</p>");
    return;
  }
  const sorted = words.slice().sort(function (a, b) {
    return a.localeCompare(b, "es", { sensitivity: "base" });
  });
  setOutput("output-2", "sort() palabras", paragraph("Array original", code(words)) + paragraph("Array ordenado", code(sorted)));
});

document.getElementById("add-sort-person").addEventListener("click", function () {
  const nameInput = document.getElementById("sort-person-name");
  const ageInput = document.getElementById("sort-person-age");
  const name = nameInput.value.trim();
  const age = Number(ageInput.value);
  if (!name || !alphaText(name) || !Number.isFinite(age)) {
    setOutput("output-3", "sort() por edad", "<p class=\"text-danger mb-0\">Ingresa un nombre valido y una edad numerica.</p>");
    return;
  }
  sortPeople.push({ nombre: name, edad: age });
  setOutput("output-3", "sort() por edad", paragraph("Personas cargadas", String(sortPeople.length)));
  nameInput.value = "";
  ageInput.value = "";
});

document.getElementById("sort-people").addEventListener("click", function () {
  if (!sortPeople.length) {
    setOutput("output-3", "sort() por edad", "<p class=\"text-danger mb-0\">Todavia no cargaste personas.</p>");
    return;
  }
  const sorted = sortPeople.slice().sort(function (a, b) {
    return a.edad - b.edad;
  });
  const rows = sorted.map(function (person) {
    return person.nombre + " - " + person.edad + " anios";
  });
  setOutput("output-3", "sort() por edad", list("Orden por edad", rows));
});

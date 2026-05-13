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

// El usuario arma su propio array de objetos para recorrerlo luego con forEach().
const people = [];

document.getElementById("greet-names").addEventListener("click", function () {
  const names = normalizeWords(document.getElementById("foreach-names").value);
  if (!names.length) {
    setOutput("output-1", "Saludos con forEach()", "<p class=\"text-danger mb-0\">Ingresa nombres separados por coma.</p>");
    return;
  }
  const greetings = [];
  names.forEach(function (name) {
    greetings.push("Hola, " + name + "!");
  });
  setOutput("output-1", "Saludos con forEach()", list("Saludos generados", greetings));
});

document.getElementById("double-numbers").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("foreach-numbers").value);
  if (!numbers.length) {
    setOutput("output-2", "Dobles con forEach()", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const doubles = [];
  numbers.forEach(function (number) {
    doubles.push(number * 2);
  });
  setOutput("output-2", "Dobles con forEach()", paragraph("Array original", code(numbers)) + paragraph("Resultado", code(doubles)));
});

document.getElementById("add-person").addEventListener("click", function () {
  const nameInput = document.getElementById("person-name");
  const ageInput = document.getElementById("person-age");
  const name = nameInput.value.trim();
  const age = Number(ageInput.value);
  if (!name || !alphaText(name) || !Number.isFinite(age)) {
    setOutput("output-3", "Personas con forEach()", "<p class=\"text-danger mb-0\">Carga un nombre valido y una edad numerica.</p>");
    return;
  }
  people.push({ nombre: name, edad: age });
  setOutput("output-3", "Personas con forEach()", paragraph("Personas cargadas", String(people.length)));
  nameInput.value = "";
  ageInput.value = "";
});

document.getElementById("show-people").addEventListener("click", function () {
  if (!people.length) {
    setOutput("output-3", "Personas con forEach()", "<p class=\"text-danger mb-0\">Todavia no cargaste personas.</p>");
    return;
  }
  const rows = [];
  people.forEach(function (person) {
    rows.push(person.nombre + " - " + person.edad + " anios");
  });
  setOutput("output-3", "Personas con forEach()", list("Personas registradas", rows));
});


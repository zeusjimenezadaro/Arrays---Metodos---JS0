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

// Los usuarios se guardan con su estado activo para filtrarlos mas tarde.
const filterUsers = [];

document.getElementById("filter-big-numbers").addEventListener("click", function () {
  const numbers = normalizeNumbers(document.getElementById("filter-numbers").value);
  if (!numbers.length) {
    setOutput("output-1", "filter() mayores a 10", "<p class=\"text-danger mb-0\">Ingresa numeros separados por coma.</p>");
    return;
  }
  const filtered = numbers.filter(function (number) {
    return number > 10;
  });
  setOutput("output-1", "filter() mayores a 10", paragraph("Array original", code(numbers)) + paragraph("Resultado", code(filtered)));
});

document.getElementById("filter-long-words").addEventListener("click", function () {
  const words = normalizeWords(document.getElementById("filter-words").value);
  if (!words.length) {
    setOutput("output-2", "filter() palabras largas", "<p class=\"text-danger mb-0\">Ingresa palabras separadas por coma.</p>");
    return;
  }
  const filtered = words.filter(function (word) {
    return word.length > 5;
  });
  setOutput("output-2", "filter() palabras largas", paragraph("Array original", code(words)) + paragraph("Resultado", code(filtered)));
});

document.getElementById("add-filter-user").addEventListener("click", function () {
  const nameInput = document.getElementById("filter-user-name");
  const activeInput = document.getElementById("filter-user-active");
  const name = nameInput.value.trim();
  if (!name || !alphaText(name)) {
    setOutput("output-3", "Usuarios activos", "<p class=\"text-danger mb-0\">Ingresa un nombre valido usando letras y espacios.</p>");
    return;
  }
  filterUsers.push({ nombre: name, activo: activeInput.checked });
  setOutput("output-3", "Usuarios activos", paragraph("Usuarios cargados", String(filterUsers.length)));
  nameInput.value = "";
  activeInput.checked = false;
});

document.getElementById("show-active-users").addEventListener("click", function () {
  if (!filterUsers.length) {
    setOutput("output-3", "Usuarios activos", "<p class=\"text-danger mb-0\">Todavia no cargaste usuarios.</p>");
    return;
  }
  const activeUsers = filterUsers.filter(function (user) {
    return user.activo;
  });
  const rows = activeUsers.map(function (user) {
    return user.nombre + " - activo";
  });
  setOutput("output-3", "Usuarios activos", list("Usuarios filtrados", rows));
});


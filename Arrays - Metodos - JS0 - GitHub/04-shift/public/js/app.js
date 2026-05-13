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

// Cada arreglo funciona como una cola donde siempre se retira el primer elemento.
const queueNumbers = [];
const messages = [];
const clients = [];

document.getElementById("add-queue-number").addEventListener("click", function () {
  const input = document.getElementById("queue-number-input");
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    setOutput("output-1", "Numeros con shift()", "<p class=\"text-danger mb-0\">Ingresa un numero valido.</p>");
    return;
  }
  queueNumbers.push(value);
  setOutput("output-1", "Numeros con shift()", paragraph("Array actual", code(queueNumbers)));
  input.value = "";
});

document.getElementById("shift-number").addEventListener("click", function () {
  if (!queueNumbers.length) {
    setOutput("output-1", "Numeros con shift()", "<p class=\"text-danger mb-0\">No hay numeros para quitar.</p>");
    return;
  }
  const removed = queueNumbers.shift();
  setOutput("output-1", "Numeros con shift()", paragraph("Numero quitado", String(removed)) + paragraph("Array actual", code(queueNumbers)));
});

document.getElementById("add-message").addEventListener("click", function () {
  const input = document.getElementById("message-input");
  const value = input.value.trim();
  if (!value) {
    setOutput("output-2", "Mensajes de chat", "<p class=\"text-danger mb-0\">Escribe un mensaje antes de agregarlo.</p>");
    return;
  }
  messages.push(value);
  setOutput("output-2", "Mensajes de chat", list("Mensajes actuales", messages));
  input.value = "";
});

document.getElementById("remove-message").addEventListener("click", function () {
  if (!messages.length) {
    setOutput("output-2", "Mensajes de chat", "<p class=\"text-danger mb-0\">No hay mensajes para eliminar.</p>");
    return;
  }
  const removed = messages.shift();
  setOutput("output-2", "Mensajes de chat", paragraph("Mensaje eliminado", removed) + list("Mensajes actuales", messages));
});

document.getElementById("add-client").addEventListener("click", function () {
  const input = document.getElementById("client-input");
  const value = input.value.trim();
  if (!value || !alphaText(value)) {
    setOutput("output-3", "Cola de atencion", "<p class=\"text-danger mb-0\">Ingresa un nombre valido usando letras y espacios.</p>");
    return;
  }
  clients.push(value);
  setOutput("output-3", "Cola de atencion", chips("Clientes en espera", clients));
  input.value = "";
});

document.getElementById("attend-client").addEventListener("click", function () {
  if (!clients.length) {
    setOutput("output-3", "Cola de atencion", "<p class=\"text-danger mb-0\">No hay clientes en espera.</p>");
    return;
  }
  const attended = clients.shift();
  setOutput("output-3", "Cola de atencion", paragraph("Cliente atendido", attended) + chips("Clientes en espera", clients));
});


const REQUIRED_ITEMS = 3;

const frutas = [];
const amigos = [];
const numeros = [10];

const fruitInput = document.getElementById("fruit-input");
const fruitError = document.getElementById("fruit-error");
const fruitOutput = document.getElementById("output-1");
const addFruitButton = document.getElementById("add-fruit");

const friendInput = document.getElementById("friend-input");
const friendError = document.getElementById("friend-error");
const friendOutput = document.getElementById("output-2");
const addFriendButton = document.getElementById("add-friend");

const numberInput = document.getElementById("number-input");
const numberError = document.getElementById("number-error");
const numberOutput = document.getElementById("output-3");
const addNumberButton = document.getElementById("add-number");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function code(value) {
  return "<code>" + escapeHtml(JSON.stringify(value)) + "</code>";
}

function line(label, value) {
  const content = typeof value === "string" && value.startsWith("<code>") ? value : escapeHtml(value);
  return "<p><strong>" + escapeHtml(label) + ":</strong> " + content + "</p>";
}

function setOutput(output, title, body) {
  output.innerHTML = "<h3>" + escapeHtml(title) + "</h3>" + body;
}

function textIsValid(value) {
  return /^[A-Za-z ]+$/.test(value.trim());
}

function showError(input, errorElement, message) {
  errorElement.textContent = message;
  errorElement.style.display = "block";
  input.style.borderColor = "#b91c1c";
}

function clearError(input, errorElement) {
  errorElement.style.display = "none";
  input.style.borderColor = "#bfd0e2";
}

function lockCompletedInput(input, button) {
  input.disabled = true;
  button.disabled = true;
}

function renderLimitedPush(output, title, arrayName, array, message) {
  const remaining = REQUIRED_ITEMS - array.length;
  const status = remaining === 0 ? "Consigna cumplida: se agregaron los tres datos pedidos." : "Faltan " + remaining + " datos.";

  setOutput(output, title,
    line("Estado", message || status) +
    line("Array " + arrayName, code(array)) +
    line("Cantidad", array.length + " de " + REQUIRED_ITEMS)
  );
}

function addLimitedTextValue(input, errorElement, button, arrayName, array, output, title) {
  const value = input.value.trim();

  if (array.length >= REQUIRED_ITEMS) {
    renderLimitedPush(output, title, arrayName, array, "Ya se agregaron los tres datos pedidos.");
    return;
  }

  if (!value || !textIsValid(value)) {
    showError(input, errorElement, "Solo se permiten letras y espacios.");
    setOutput(output, title, "<p><strong>Error:</strong> solo se permiten letras y espacios.</p>");
    return;
  }

  clearError(input, errorElement);
  array.push(value);
  input.value = "";

  if (array.length === REQUIRED_ITEMS) {
    lockCompletedInput(input, button);
  }

  renderLimitedPush(output, title, arrayName, array);
}

addFruitButton.addEventListener("click", function () {
  addLimitedTextValue(fruitInput, fruitError, addFruitButton, "frutas", frutas, fruitOutput, "Frutas con push()");
});

addFriendButton.addEventListener("click", function () {
  addLimitedTextValue(friendInput, friendError, addFriendButton, "amigos", amigos, friendOutput, "Array amigos con push()");
});

addNumberButton.addEventListener("click", function () {
  const value = numberInput.value.trim();
  const number = Number(value);
  const lastNumber = numeros[numeros.length - 1];

  if (!/^-?\d+$/.test(value) || number <= lastNumber) {
    showError(numberInput, numberError, "Ingresa solo numeros enteros mayores al ultimo valor.");
    setOutput(numberOutput, "Mayor que el ultimo", "<p><strong>Error:</strong> ingresa un numero entero mayor a " + escapeHtml(lastNumber) + ".</p>");
    return;
  }

  clearError(numberInput, numberError);
  numeros.push(number);
  numberInput.value = "";
  setOutput(numberOutput, "Mayor que el ultimo",
    line("Array numeros", code(numeros)) +
    line("Ultimo numero", numeros[numeros.length - 1])
  );
});

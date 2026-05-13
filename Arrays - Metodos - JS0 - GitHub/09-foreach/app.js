const express = require("express");
const path = require("path");

const app = express();
const PORT = 3008;

// Publica la carpeta public para servir HTML, CSS y JS del proyecto.
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

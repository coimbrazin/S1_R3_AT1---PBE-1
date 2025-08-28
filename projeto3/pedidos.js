const express = require("express");
const app = express();

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Servidor pedidos respondendo na porta ${PORT}`);
})

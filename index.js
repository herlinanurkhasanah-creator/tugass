const express = require("express");
const db = require("./db");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("TES SERVER HIDUP");
});

app.get("/buku", (req, res) => {
  res.send("ROUTE BUKU TERBACA");
});

app.listen(PORT, () => {
  console.log("SERVER TEST JALAN DI PORT 3000");
});

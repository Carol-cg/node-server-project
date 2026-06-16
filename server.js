const express = require("express");
const app = express();

const PORT = 3000;

const books = [
  { id: 1, title: "Harry Potter" },
  { id: 2, title: "The Hobbit" },
  { id: 3, title: "Dune" }
];

app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
import express from "express";
import * as db from "./data/db.js";

const PORT = 3010;
const app = express();

app.use(express.json());

app.get("/api/books", (req, res) => {
  const books = db.getBooks();
  res.status(200).json(books);
});

app.get("/api/books/:id", (req, res) => {
  const book = db.getBookById(req.params.id);
  if (!book) {
    return res.status(404).json("Book not found");
  }
  res.status(200).json(book);
});
//200 sikeres
//201 létrehozás
//400 hiányos
//404 nem található
app.post("/api/books", (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json("Missing credentials");
  }
  const saved = db.saveBook(title, author, year);
  const book = db.getBookById(saved.lastInsertRowid);
  res.status(201).json(book);
});

app.put("/api/books/:id", (req, res) => {
  const id = req.params.id;
  const exsisting = db.getBookById(id);
  if (!exsisting) {
    return res.status(404).json("Book not found");
  }
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json("Missing credentials");
  }
  db.updateBook(id, title, author, year);
  const book = db.getBookById(id);
  res.status(200).json(book);
});

app.listen(PORT, () => {
  console.log(`Server runs on ${PORT}`);
});

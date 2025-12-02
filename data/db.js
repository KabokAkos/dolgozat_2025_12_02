import Database from "better-sqlite3";

const db = new Database("./data/database.sqlite");

db.prepare(
  `CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    author TEXT,
    year TEXT)`
).run();

export const getBooks = () => db.prepare("SELECT * FROM books").all();

export const getBookById = (id) =>
  db.prepare("SELECT * FROM books WHERE id = ?").get(id);

export const saveBook = (title, author, year) =>
  db
    .prepare("INSERT INTO books (title, author, year) VALUES (?, ?, ?)")
    .run(title, author, year);

export const updateBook = (id, title, author, year) =>
  db
    .prepare("UPDATE books SET title = ?, author = ?, year = ? WHERE id = ?")
    .run( title, author, year, id);

const books = getBooks();

if (books.length === 0) {
  saveBook("Micimackó", "Megmondó Márton", "1999");
  saveBook("Micimackó2", "Altató András", "2005");
  saveBook("Micimackó3", "Felejtő Ferenc", "2025");
  saveBook("Micimackó4", "Hazudozó Henrik", "2016");
}


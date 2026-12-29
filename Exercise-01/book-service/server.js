const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// اطلاعات اولیه کتاب‌ها
let books = [
  { id: 1, title: "Clean Code", author: "Robert Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" }
];

// متد اول: نمایش همه کتاب‌ها
app.get("/books", (req, res) => {
  res.json(books);
});

// متد دوم: جستجوی کتاب بر اساس شناسه
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});

// متد سوم: افزودن کتاب جدید
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: "Title and author are required"
    });
  }

  const newBook = {
    id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json(newBook);
});

// راه‌اندازی سرویس
app.listen(PORT, () => {
  console.log(`Book Service is running on http://localhost:${PORT}`);
});
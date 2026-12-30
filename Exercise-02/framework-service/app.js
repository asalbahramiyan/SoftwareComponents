const ServiceFramework = require("./core/ServiceFramework");
const BookService = require("./services/BookService");

// ساخت چارچوب
const framework = new ServiceFramework();

// ساخت سرویس کتابخانه
const bookService = new BookService();

// ثبت سرویس در چارچوب
framework.registerService("books", bookService);

// دریافت سرویس از چارچوب
const books = framework.getService("books");

// اجرای عملیات سرویس
console.log("All Books:");
console.log(books.getAllBooks());

console.log("Search Book:");
console.log(books.searchBook(1));

console.log("Add New Book:");
console.log(books.addBook("Design Patterns", "Erich Gamma"));

console.log("Available Services:");
console.log(framework.listServices());
class BookService {
    constructor() {
        this.books = [
            { id: 1, title: "Clean Code", author: "Robert Martin" },
            { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" }
        ];
    }

    getAllBooks() {
        return this.books;
    }

    addBook(title, author) {
        const newBook = {
            id: this.books.length + 1,
            title,
            author
        };

        this.books.push(newBook);
        return newBook;
    }

    searchBook(id) {
        return this.books.find(book => book.id === Number(id));
    }
}

module.exports = BookService;
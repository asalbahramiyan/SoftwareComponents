
# Book Management Service

## 1. Project Description
This project is a small service-oriented application developed to manage books.
It provides book management operations through HTTP requests.

## 2. Technologies
- JavaScript
- Node.js
- Express.js

## 3. Service Operations

### 1. Get All Books
- Method: GET
- Endpoint: `/books`
- Description: Returns the list of all books.

### 2. Get Book by ID
- Method: GET
- Endpoint: `/books/:id`
- Description: Finds and returns a book using its ID.

### 3. Add a New Book
- Method: POST
- Endpoint: `/books`
- Description: Adds a new book with its title and author.

## 4. How to Run

Install dependencies:

```bash
npm install
```

Start the service:

```bash
node server.js
```

The service runs at:

`http://localhost:3000`

## 5. Example Data

- Clean Code — Robert Martin
- The Pragmatic Programmer — Andrew Hunt
- Design Patterns — Erich Gamma

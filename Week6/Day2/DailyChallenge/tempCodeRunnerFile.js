"use strict";
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    getBookDetails(isbn) {
        const book = this.books.find(book => book.isbn === isbn);
        if (book) {
            return `${book.title}, ${book.author}, ${book.isbn}, ${book.publishedYear}`;
        }
        return `Book not found`;
    }
}

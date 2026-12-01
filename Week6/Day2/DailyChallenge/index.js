"use strict";
//Building a Library System with TypeScript Classes and Interfaces
//#2 -Create a class Library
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
        return "Book not found";
    }
    getBookTitles() {
        return this.books.map(book => book.title);
    }
}
//#3 -Create a class Library
class DigitalLibrary extends Library {
    website;
    constructor(website) {
        super();
        this.website = website;
    }
    listBooks() {
        return this.getBookTitles();
    }
}
const myLibrary = new DigitalLibrary("https://mylibrary.com");
myLibrary.addBook({
    title: "snldnd",
    author: "MArios",
    isbn: "123",
    publishedYear: 2008,
    genre: "Test"
});
myLibrary.addBook({
    title: "sx;dk;knd",
    author: "Theodora",
    isbn: "456",
    publishedYear: 2010,
    genre: "Test2"
});
console.log(myLibrary.getBookDetails("123"));
console.log(myLibrary.getBookDetails("456"));
console.log(myLibrary.listBooks());

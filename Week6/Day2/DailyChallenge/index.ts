//Building a Library System with TypeScript Classes and Interfaces

//#1 - Define an interface Book 

interface Book {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    genre?: string
}

//#2 -Create a class Library

class Library {
   private books: Book [] = [];

   public addBook (book : Book ): void {
    this.books.push(book);
   }
   public getBookDetails (isbn:string): string {
    const book = this.books.find(book => book.isbn === isbn);
    
    if (book) {
        return `${book.title}, ${book.author}, ${book.isbn}, ${book.publishedYear}`; 
    }
        return "Book not found"; 
    }
     public getBookTitles(): string[] {
        return this.books.map(book => book.title);
    }
}

//#3 -Create a class Library

class DigitalLibrary extends Library {
    readonly website: string;

    constructor (website:string){
        super();
        this.website = website;
    }
   
    public listBooks(): string[] {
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
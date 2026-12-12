interface LibraryType {
  libraryName: string;
  location: string;
  libraryCode: number;
  isOpened: boolean;
  booksCollection: string[];

  addNewBook(bookName: string): string;
  removeBook(bookName: string): string;
  listAllBooks(): string[];
}

let library: LibraryType = {
  libraryName: "Hexaware Library",
  location: "Chennai",
  libraryCode: 83729,
  isOpened: true,
  booksCollection: [
    "The Jungle Book",
    "Harry Potter",
    "The Flash",
    "Creative Mind",
  ],

  addNewBook(bookName) {
    this.booksCollection.push(bookName);
    return `${bookName} is added successfully`;
  },

  removeBook(bookName) {
    this.booksCollection = this.booksCollection.filter((el) => el !== bookName);
    return `${bookName} Removed successfully`;
  },

  listAllBooks: function () {
    return this.booksCollection;
  },
};

console.log(library.addNewBook("The Quantum Physics and Theory"));
console.log(library.listAllBooks());
console.log(library.removeBook("The Flash"));
console.log(library.listAllBooks());

export {};

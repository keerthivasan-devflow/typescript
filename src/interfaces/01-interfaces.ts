interface Library {
  name: string;
  collections: string[];
  location: string;

  addBooks(book: string): string[];
  removeBooks(book: string): string[];
  listBooks(): string[];
}

let library: Library = {
  name: "Government Library",
  collections: ["Javascript", "Python", "Ruby", "Datastructures"],
  location: "Ashok Nagar, Chennai",

  addBooks(book: string) {
    this.collections.push(book);
    return this.collections;
  },

  removeBooks(book: string) {
    this.collections = this.collections.filter(
      (_, i) => i !== this.collections.indexOf(book),
    );

    return this.collections;
  },

  listBooks() {
    return this.collections;
  },
};
// Step 1: To list out all the available books from the library.
console.log(library.listBooks());

// Step 2: To add few books to the library collections and then verify it.
library.addBooks("Cybersecurity and networks");
library.addBooks("Computer Graphics");
console.log(library.collections);

// Step 3: To remove any of the books from the library collections and then verify it.
library.removeBooks("Python");
console.log(library.collections);

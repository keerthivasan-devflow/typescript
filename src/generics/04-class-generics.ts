type Book = {
  name: string;
  author: string;
  year: number;
};

type Cloth = {
  name: string;
  material: string;
  size: number;
};

class ShoppingCart<T> {
  private items: T[] = [];

  addItems(item: T) {
    this.items.push(item);
  }

  getItems() {
    return this.items;
  }
}

let book = new ShoppingCart<Book>();
book.addItems({
  name: "Java Programming",
  author: "Hendrey Bell",
  year: 2025,
});

let cloth = new ShoppingCart<Cloth>();
cloth.addItems({
  name: "Kurtis for men",
  material: "Silk Cotton",
  size: 36,
});

let str = new ShoppingCart<string>();
str.addItems("Laptops");
str.addItems("Watches");

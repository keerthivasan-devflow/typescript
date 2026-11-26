class OnlineFruitsPurchase {
  // private items: string[] | number[] = []; // In this case fruits.addItems(500) will be allowed
  private items: (string | number)[] = [];

  addItems(item: string | number) {
    this.items.push(item);
  }

  getItems() {
    return this.items;
  }
}

let fruit = new OnlineFruitsPurchase();
fruit.addItems("apples");
fruit.addItems("mangoes");
fruit.addItems(35000); // This will be silently allowed due to "items" container could be either a string | number.
console.log(fruit.getItems());

let fruitPrice = new OnlineFruitsPurchase();
fruitPrice.addItems(25000);
fruitPrice.addItems(45000);
console.log(fruitPrice.getItems());

// Example: Generic Type
class OnlineVegetablesPurchase<T> {
  private items: T[] = [];

  addItems(item: T) {
    this.items.push(item);
  }

  getItems() {
    return this.items;
  }
}

let vegetable = new OnlineVegetablesPurchase<string>();
vegetable.addItems("potatoes");
vegetable.addItems("tomatoes");
vegetable.addItems(35000); // This cannot be allowed due to incompatible type.
console.log(vegetable.getItems());

let vegPrice = new OnlineVegetablesPurchase<number>();
vegPrice.addItems(25000);
vegPrice.addItems(45000);
console.log(vegPrice.getItems());


function GetterDecorator(
  value: (this: Product) => number,
  context: ClassGetterDecoratorContext<Product, number>,
) {
  return function (this: Product) {
    const result = value.call(this);
    console.log("Getter called, result:", result);
    return result;
  };
}

class Product {
  name: string;
  private price: number;

  @GetterDecorator
  get priceValue() {
    return this.price;
  }

  set priceValue(value: number) {
    if (value > 0) {
      this.price = value;
    } else {
      throw new Error("Value should be greater than 0");
    }
  }

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

const product = new Product("apple", 25000);
product.priceValue = 87000;
console.log(product.priceValue);

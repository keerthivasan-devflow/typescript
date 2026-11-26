function InstancePropertyDecorator(
  initialValue: string,
  context: ClassFieldDecoratorContext<Product, string>,
) {
  let value = initialValue;

  return {
    get() {
      return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
    },
    set(newValue: string) {
      value = newValue.toLowerCase();
    },
  };
}

class Product {
  @InstancePropertyDecorator
  name: string = ""; // ✅ must initialize so decorator gets a string

  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

const product = new Product("apple", 25000);
console.log(product.name); // "Apple"

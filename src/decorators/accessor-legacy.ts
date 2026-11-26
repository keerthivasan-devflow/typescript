function AccessorDecorator(
  target: any,
  accessor: string,
  descriptor: PropertyDescriptor,
) {
  const getter = descriptor.get;
  const setter = descriptor.set;

  descriptor.get = function () {
    return getter?.call(this);
  };

  descriptor.set = function (value: number) {
    setter?.call(this, value);
  };
}

class Product {
  name: string;
  private price: number;

  @AccessorDecorator
  get() {
    return this.price;
  }

  set(value: number) {
    if (value > 0) {
      this.price == value;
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
console.log(product);

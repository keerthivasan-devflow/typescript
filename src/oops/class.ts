// Example 1 - When you call new Example()
// 1. Creates a new empty object - {}
// 2. Sets its internal prototype to Example.prototype.
// 3. Calls the default constructor: constructor(){} - This will be injected into your output javascript file.
// 4. Initializes class fields - name, price, isAvailable.
// 5. Returns the new object.

class Products {
  name: string = "Reno 12 Phone";
  price: number = 32000;
  isAvailable: boolean = true;
}

const p1 = new Products();
const p2 = new Products();

// Example 2: How to create a simple class with an instace properties and assign values to them.
class Products1 {
  name: string;
  price: number;
  isAvailable: boolean;

  constructor(name: string, price: number, availability: boolean) {
    this.name = name;
    this.price = price;
    this.isAvailable = availability;
  }
}

const product1 = new Products1("Boat Headset", 7500, true);
const product2 = new Products1("Titan Watch", 3500, true);
const product3 = new Products1("Milton Lunch Box", 700, true);

console.log(product1);
console.log(product2);
console.log(product3);

// Example 3: Shorter-syntax to the above example

// you don’t always have to declare class properties separately and then assign them inside the constructor.
// Instead, you can declare and initialize them directly in the constructor’s parameter list by prefixing the
// parameters with an access modifier (public, private, or readonly)

// TypeScript auto-declares and auto-assigns properties.
class Products2 {
  constructor(
    public name: string,
    public price: number,
    public availability: boolean,
  ) {}
}

const pr1 = new Products2("Boat Headset", 7500, true);
const pr2 = new Products2("Titan Watch", 3500, true);
const pr3 = new Products2("Milton Lunch Box", 700, true);

console.log(pr1);
console.log(pr2);
console.log(pr3);

let colors: string[] = ["red", "green", "blue"];

let tens: readonly number[] = [10, 20, 30];

// Note: Why does a "readonly" array throw a Typescript error but still allow the value to be updated at runtime?
// Because typescript removes type annotations during compilation.
// 1. readonly → Compile-time protection.
// 2. Object.freeze() → Runtime protection.
tens[2] = 60;

let mixed: (string | number | boolean)[] = ["typescript", 174640, true];

let vegetables: { name: string; price: number }[] = [
  { name: "potato", price: 250 },
  { name: "beans", price: 300 },
];

type GadgetsTypes = {
  id: number;
  name: string;
  price: number;
  available: boolean;
  features: string[];
};

let gadgets: GadgetsTypes[] = [
  {
    id: 1,
    name: "Smartwatch",
    price: 199.99,
    available: true,
    features: ["Heart Rate Monitor", "GPS", "Water Resistant"],
  },
  {
    id: 2,
    name: "Gaming Laptop",
    price: 1499.0,
    available: false,
    features: ["RTX 4070 GPU", "16GB RAM", "RGB Keyboard"],
  },
  {
    id: 3,
    name: "Wireless Earbuds",
    price: 89.5,
    available: true,
    features: ["Noise Cancellation", "Bluetooth 5.3", "Touch Controls"],
  },
];

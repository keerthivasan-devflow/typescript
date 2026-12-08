// To accept multiple possible types, making code flexible while still enforcing type safety.

// - Unlike any, unions restrict values to specific allowed types.
// - API responses - Handle different response formats (e.g., success vs error).

// Example 1: Mixed-Array Literals
let mixed = ["apples", 174640, true];

// Example 2: Coditional Expression or Function Declaration
let evaluate = Math.random() > 0.5 ? "yes" : 0;

function check(val) {
  if (typeof val === "number") return val;
  return "The given input is not a number";
}

console.log(check("10"));

// Example 3: Object Literals w/ Incompatible Properties
let configs = [
  { mode: "light", brightness: 80 },
  { mode: "dark", contrast: 50 },
];

// Example 4: Different Class Instances
class Dog {
  constructor(public name: string) {}
  bark() {
    console.log(`${this.name} says: Woof!`);
  }
}

class Cat {
  constructor(public name: string) {}
  meow() {
    console.log(`${this.name} says: Meow!`);
  }
}

let pets = [new Dog("Buddy"), new Cat("Kitty")];

for (let pet of pets) {
  if (pet instanceof Dog) {
    pet.bark();
  } else {
    pet.meow();
  }
}

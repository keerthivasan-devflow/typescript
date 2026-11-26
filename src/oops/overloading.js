
class Calculator {
  // Overload signatures
  add(x: number): number;
  add(x: number, y: number): number;
  add(x: number, y: number, z: number): number;

  // Recommended single implementation with optional parameters - "Compile-Time Polymorphism"
  // Compile-time safety: TypeScript enforces that x is always a number, and y/z are optional numbers.
  // Runtime behavior: Uses undefined checks to decide which branch to execute.
  add(x: number, y?: number, z?: number): number {
    if (y === undefined) return x;
    if (z === undefined) return x + y;
    return x + y + z;
  }

  // Another approach - This causes runtime polymorphism
  add(x: number, y: number, z: number) {
    if (arguments.length === 1) return x;
    else if (arguments.length === 2) return x + y;
    else if (arguments.length === 3) return x + y + z;
    else return "You've passed more than 3 parameters!";
  }
}


// Example: In JS, functions are objects with a single implementation. 
// If you define multiple functions with the same name, the last one wins
function Calculator() {
  // constructor (empty here)
}

// First definition
Calculator.prototype.add = function(x) {
  return x;
};

// Overwritten by second definition
Calculator.prototype.add = function(x, y) {
  return x + y;
};

// Overwritten again by third definition
Calculator.prototype.add = function(x, y, z) {
  return x + y + z;
};

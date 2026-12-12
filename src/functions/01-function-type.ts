// Example 1: Basic function to add two numbers
// Problem 1: The variable "calculate" is initially inferred as "any". Therefore it can later hold values
// of any type like string, number, etc. but the intent is to restrict it specifically to a function type.

function addition(x: number, y: number) {
  console.log(x + y);
}

// Case 1
// let calculate;
// calculate = addition;
// calculate(100, 200);
// calculate = "Lorem ipsum is a dummy or placeholder text";
// console.log(calculate);
// calculate(100, 200); // Both compile-time and runtime error (TypeError) will be encountered.

// Case 2
// Problem 2: The type "Function" is too broad. I want to restrict it so only a specific function can be executed.
// let calculate: Function;
// calculate = addition;
// calculate(500, 300);
// calculate = "Lorem ipsum is a dummy or placeholder text";
// function display() {
//   console.log("Welcome your suggestions and feedback!");
// }
// calculate = display;
// calculate();

// Case 3
function multiply(a: number, b: number): number {
  return a * b;
}

// Important Note: TypeScript uses arrow syntax (=>) to describe function return types, whereas
// function declarations use a colon (:) to specify their return type.

type FunctionType = (x: number, y: number) => number;
let calculate: FunctionType;
calculate = multiply;
console.log(calculate(9, 9));
// calculate = addition;

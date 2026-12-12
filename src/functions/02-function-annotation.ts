// Example 1: Explicit Type Annotations for Parameters and Return Type
function rectangle(length: number, width: number): number {
  return length * width;
}
console.log(rectangle(10, 15));

// Example 2: Automatic Type Inference for Parameters and Return Type
// If parameters have no annotations and no default values, they default to "any".

// The return type of a function is inferred automatically from its return value, not from its parameters.
// Function sometimes will not return a value. so "void" must be return type.

// function cylinder(PI, radius, height) {
//   return PI * radius * radius * height;
// }
// console.log(cylinder(3.14, 6, 2));

// Example 3: Passing a callback function as a parameter with type annotation
function addcart() {
  console.log("Adding an item to the cart!");
}

function purchaseorder() {
  console.log("proceed payment to purchase the order");
}

function shoppingcart(
  message: string,
  cartCallback: () => void,
  purchaseCallback: () => void,
) {
  console.log(message);
  cartCallback();
  purchaseCallback();
}

shoppingcart("Welcome to our website!", addcart, purchaseorder);

// Example 4: Type Annotations for Callback Function Parameters and Return Types
let square = (a: number): number => a * a;
console.log(square(5));

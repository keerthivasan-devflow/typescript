// Example 1: Parameters and return type defined with explicit type annotations.
function rectangle(length: number, width: number): number {
  return length * width;
}
console.log(rectangle(10, 15));

// Example 2: TypeScript infers both parameter and return types implicitly.
// If parameters have no annotations and no default values, they default to "any".
function cylinder(PI, radius, height) {
  return PI * radius * radius * height;
}
console.log(cylinder(3.14, 6, 2));

// Example 3: Callback Function: Parameters and return type defined with explicit type annotations.
let square = (a: number): number => a * a;
console.log(square(5));

// Example 4: Passing a callback function as a parameter with type annotation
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

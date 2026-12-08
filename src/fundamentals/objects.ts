// TypeScript Objects – TypeScript will throw an error in the following cases

// 1. Adding unknown properties – Attempting to add a property that is not defined in the declared object type.

// 2. Missing required properties – Omitting a required property during object initialization. All required properties
// must be provided unless they are explicitly marked as optional using `?` (e.g., `age?: number`).

// 3. Type mismatch in properties – Assigning a value that does not match the declared data type of an object property.

// 4. Accessing unknown properties – Attempting to access a property that is not defined in the declared object type.

// Example 1: To define type of an object using inline object approach
let employee: {
  firstname: string;
  lastname: string;
  age: number;
} = {
  firstname: "keerthivasan",
  lastname: "mani",
  age: 28,
};

// Example 2: Excess Property Checks - This is a specialized defense mechanism that flags an error
// when you assign an object literal containing unknown or extra properties directly to a structured type.

type CustomerType = {
  name: string;
  age: number;
};

const customer: CustomerType = {
  name: "Alice",
  age: 30,
  // email: "alice@example.com",
};

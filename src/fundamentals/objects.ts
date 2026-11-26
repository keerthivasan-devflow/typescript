// Example 1: To define type of an object using inline object approach
let person: {
  firstname: string;
  lastname: string;
  age: number;
} = {
  firstname: "keerthivasan",
  lastname: "mani",
  age: 28,
};

// Excess Property Checks
type User = {
  name: string;
  age: number;
};

// Example 2: Excess Property Checks
// Error: Object literal may specify only known properties
const user: User = {
  name: "Alice",
  age: 30,
  //email: "alice@example.com", // Therefore, it throws an error.
};

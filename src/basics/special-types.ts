// It basically instructs the compiler to skip type-checking. Think of it as a temporary fallback when
// you want to bypass type checking. Safer alternatives are unknown (forces type checks before use), union types, or generics.

// By falling back to "any", you lose type safety and essentially revert to plain javascript. The core advantage
// of typeScript lies in its ability to enforce strict typing or type safety, ensuring safer and more predictable code.

// Gradual migration - Dynamic data - Third‑party libraries - Prototyping

// Note that to disable implicit typing to the "any" type, you change the "noImplicitAny" option in the tsconfig.json

let temp: any;
temp = 10;
temp = "welcome";
temp = true;

let placeholder: unknown;
placeholder = 10;
placeholder = "welcome";

// When the type of a variable cannot be determined at the time of declaration or initialization, you can
// assign it the type unknown to indicate that its actual type will be resolved later through type checks or assertions.

// Example 1: Type Narrowing
let text: string;
text = temp; // No error! due to "any" type
// text = placeholder; // Error! due to "unknow type" whose value is not assignable to "string" datatype.
if (typeof placeholder === "string") {
  text = placeholder;
}

// Example 2: Type Assertion
let str: string = placeholder as string;

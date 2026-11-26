## any

It basically instructs the compiler to skip type-checking. Think of it as a temporary fallback when you want to bypass type checking. Safer alternatives include unknown (forces type checks before use), union types, or generics.

By falling back to "any", you lose type safety and essentially revert to plain javaScript. The core advantage of typeScript lies in its ability to enforce strict typing or type safety, ensuring safer and more predictable code.

Note that to disable implicit typing to the "any" type, you change the noImplicitAny option in the `tsconfig.json

## Advantages of "any"

- Gradual migration
- Dynamic data
- Third‑party libraries
- Prototyping
- Complex scenarios

## Difference between "any" vs "unknow"

1. Compiler says "do whatever you want, I won’t check."
   - When you declare a variable with "any", can indeed hold any type of value. That value can be assigned to another variable without any restrictions which means compiler effectively stops enforcing type safety.

2. When the type of a variable cannot be determined at the time of declaration or initialization, you can assign it the type unknown to indicate that its actual type will be resolved later through type checks or assertions. This emphasizes that unknown is a placeholder type for values whose type isn’t known upfront. This forces you to validate the type first, preventing runtime errors.

## Union Type

A union type allows a variable or function parameter or return value of a function to accept multiple possible types, making code flexible while still enforcing type safety.(Accepts multiple possible types without losing type safety)

- Unlike any, unions restrict values to specific allowed types.
- API responses - Handle different response formats (e.g., success vs error).

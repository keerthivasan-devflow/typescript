## Type Narrowing

Type narrowing is the process of taking a broad variable type like a union of `string | number` and refining it into a more specific type within a specific code block.

## Type Gaurds

Type Guards are powerful constructs that allow you to narrow down the type of a variable within a specific scope. It helps us to enforce type safety by providing explicit checks that determine the specific type of a variable at runtime.

- Why Use Type Guards?
  - Type Safety - Ensure operations are only performed on appropriate types.
  - Error Prevention - Catch type-related errors at compile time.
  - Runtime Safety - Add an extra layer of type checking at runtime.

## Type Gaurds

1. typeof is used to check basic primitive types like strings, numbers, boolean etc.
2. instanceof is used to check whether a runtime value is an instance of a particular class/constructor.
3. Type gaurds are safer but they involve an actual check at at runtime.

## Type Assertion

- Typescript, trust me! I know this is a "string" or any other datatype. Type assertion does not check anything at runtime.

## Non-null Assertion Operator - Exclamation (!)

It tells the TypeScript compiler: I am certain this value is not null or undefined. Trust me and don’t complain about possible null values.

## Generic HTML Elements vs Specialized HTML Elements in the DOM

1. Generic HTML elements — These represent any standard element and expose only the common properties shared across all tags such as id, class, and title.

2. Specialized HTML elements — These are subclasses of HTMLElement tailored to specific tags. They provide additional properties and methods unique to their role, such as HTMLInputElement, HTMLButtonElement, HTMLAnchorElement, or HTMLFormElement.

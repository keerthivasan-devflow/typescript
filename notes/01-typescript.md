## Why do we need to install typescript but not javascript?

Typescript code needs to be compiled into javascript code in order to execute that code in javascript runtime like browser or nodejs Therefore while installing the typescript, its compiler also gets installed automatically.

## Typescript — Strongly-typed Programming Language

TypeScript is called a superset of JavaScript — it enforces type safety during development but doesn't change runtime behavior. This means that error prevents you from running unsafe code, but after compilation, the type annotations vanished.

1. Compile-Time Enforcement
   - Safety during development → Early Check → The compiler checks all expressions against type rules before generating executable code.
   - If mismatches are found, compilation fails.

2. No Runtime Overhead
   - After compilation, the generated JavaScript has no type annotations or checks. It runs exactly like javaScript.
   - Since types don’t exist at runtime, performance isn’t affected.
   - There is zero additional cost in terms of memory usage, CPU cycles, or execution speed because the runtime doesn’t need to evaluate or enforce types.

## Type Inference

- Datatype of the variable will be inferred at the moment of initialization.
- Once that type is determined, any attempt to assign a value of a different type later will result in a compile-time error.
- Basic Inference → based on the assigned value.
- Contextual Typing → based on how and where code is used, especially effective or powerful in callbacks and object literals.
- TypeScript uses ad-hoc inference rules.
- If typeScript fails to find a best common type, it falls back to a union type.
- You can always override inference with explicit type annotations when needed.

## When to use type inference

- Local variables with assignments.
- Simple inline callbacks where inference is strong - array methods, event listeners callbacks, promise chains, timers
- Internal code where readability isn’t harmed by inference.

## When to use type annotation

- Function parameters - By default function parameters will be `any` type.
- Generics
- Union or Intersection Types or Literal types
- When typescript fallbacks to a broad `union or any` type.

## Ad-hoc Inference Rules

TypeScript doesn’t have a single, mathematically elegant inference system. Instead, it uses ad-hoc inference rules — a collection of practical, case-specific heuristics designed to balance type safety with JavaScript’s flexibility.

Examples of ad-hoc rules

- Variable initialization → infer type directly from the assigned value.
- Function return type → infer from the return expression.
- Contextual typing → infer parameter types from surrounding usage.
- Best common type → infer a type that works across multiple values in an array or expression.

## Fallback to `any type`

1. Uninitialized variables
2. Function Parameters

## Fallback to `union type`

When TypeScript cannot find a single "best common type" among multiple values, it falls back to a union type. This means it combines all possible types into a union, ensuring type safety but requiring you to handle multiple possibilities.

1. Mixed Array Literals
2. Conditional Expressions or Function Declarations
3. Object literals with incompatible shapes
4. Different Class Instances

## Implicit any type vs Explicit any type

1. Implicit any type inference - "noImplicitAny": true - the compiler warns: variable "x" implicitly has an "any" - not safe
2. Explicity any type annotation - You're deliberately telling the compiler: "I know this can be anything, and I don’t want type checking"

## Static-type Checking

Static-type checking means the compiler verifies variable, parameter, and return types at compile time, before the program runs. This ensures type mismatches are caught early, improving safety and tooling support, but it does not affect runtime behavior.

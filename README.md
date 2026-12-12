## Typescript Installation Setup

- Refer - Procademy Youtube Channel
- Package Installation - `npm install -g typescript`
- Execute your typescript file - `tsc filename`

## Typescript - Table of Contents

## Fundamental concepts

1. Typescript Installation Setup → But why?
2. Typescript Introduction
3. Typescript Features
   - Compile-Time Enforcement
   - No Runtime Overhead
4. Type Inference or Implicit Type
   - Basic Inference
   - Contextual Typing
   - Ad-hoc Inference Rules
   - Fallback to any type
   - Fallback to union type
5. Type Annotation or Explicit Type
6. When to use type inference vs type annotation
7. "strictNullChecks": true
   - Why TypeScript infers `any` for an uninitialized variables
   - Why TypeScript doesn’t infer `undefined`
8. Static Type Checking
9. Type Alias
10. Datatypes - Number vs String vs Boolean
11. Arrays
    - Array with a single datatype
    - Union array
    - Define an array of objects
    - `readonly` array
12. Tuples
    - Features of tuples
    - Define a tuple
    - `readonly` tuple
    - Optional elements
    - Rest elements
13. Objects
    - Define type of an object using inline object or type alias or interface
    - Excess property check
    - Excess property check disappears
    - Arbitrary object properties
    - How to handle to bypass excess property check
    - `readonly` property of an object
14. Enums
15. Special Types — `any vs unknown vs never`
16. Union Type
17. Intersection Type w/ Primitive vs Non-primitive Datatypes
18. Literal or String Literal or Template Literal Types
19. Type Narrowing
20. Type Assertion or Type Casting
    - "as" keyword (recommended for use) or Angle brackets (older way and conflicts w/ JSX Elements)
    - Non-null assertion operator - Exclamation mark (!)
    - Generic HTML Elements vs Specific-HTMLElements
21. Type Gaurd (Safer Alternative to Type Assertion)
22. Index Properties

## Interfaces

1. Interfaces Definitions
2. Extending Interfaces
3. Readonly vs Optional Properties
4. Issue with Readonly-In-Interfaces - What's the fix?
5. Function w/ Interface
6. Structural Typing

## Functions

1. Function Type
2. Specific Function Type
3. Function Parameters
   - Explicit Type Annotations for Parameters and Return Type
   - Automatic Type Inference for Parameters and Return Type
   - Callback Functions as Parameters with Type Annotations
4. Function Return Types
   - Automatic Return Type Inference Based on the Return Statement
   - Special Return Types – `void` and `undefined`
5. Callback Functions – Type Annotations for Callback Function Parameters and Return Types
6. Function Overloading

## Object-Oriented Programming Concepts

1. Class - Instance Properties
2. Constructor - Default Constructor vs Parameterized Constructor
3. Create Methods in a Class - Passing Parameters to Class Methods - Invoking Class Methods
4. Access Modifiers
5. `readonly` keyword
6. Inheritance
7. Method Overriding vs Method Overloading (not natively supported by javascript or typescript)
8. Getters vs Setters

## Generics

1. Generic Functions - working w/ arrays and objects
2. Multiple Generic Types
3. Generics Constraints
   - `extends`
   - `keyOf`
4. Generic Class
5. Generic vs Union Type

## Decorators

1. Decorator Function
2. Decorator Factory
3. Types of Decorators
   - Class Decorator
   - Field or Property Decorator (static or instance)
   - Accessor Decorator
   - Method Decorator
   - Parameter Decorator (deprecated from 5+ versions)

## Advanced Types

1. Intrinsic String Manipulation Types
2. Conditional Types
3. Mapped Types
4. Discriminated Union Types

## Typescript Compiler Options Configuration

1. Configuring Typescript Compiler
2. Excluding or Including Files (OR) Folders from Typescript Compiler - "Exclude or Include Property"
3. Setting a Compilation "Target Property"
4. Setting a Core "Lib Property"
5. allowJS | checkJS Options
6. rootDir | outDir Options
7. Prevents Emitting Javascript Files
8. Type Checking Compiler Options
9. Code Quality Compiler Options

## Questions

1. Why do we need to install typescript?
2. When I hover-over `let score = 10`, the tooltip shows `let score: number`. But when I hover-over `const PI = 2.14`, it shows`PI: 2.14`. Why does the hover display differ between let and const declarations?

## Uncaught SyntaxError: Unexpected token 'export'

1. Include "type=module" in the script tag like below example

```html
<script type="module" src="dist/app.js"></script>
```

2. Update tsconfig.json where `"module": "none"` - This prevents typescript from inserting `export {}` in your compiled app.js file.

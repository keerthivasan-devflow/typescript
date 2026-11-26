## Typescript Objects

1. Adding unknown properties - If you declare an object type (via an interface, type alias, or inferred literal) and then try to add a property that isn’t part of that type, TypeScript will throw an error.

2. Missing known or required properties - If you omit a required property, TypeScript will also throw an error. Unless the property is marked optional (age?: number), you must provide it. This is a good practice in typescript while declaration of an object.

3. Type mismatch error in properties - If you update an object property with a value of the wrong data type, it will throw an error.

4. Accessing unknown properties - Attempting to log an unknown property will result in a compile-time error

## Excess Property Check

Excess property checking is a specialized defense mechanism that flags an error when you assign an object literal containing unknown or extra properties directly to a structured type.

## Arbitrary Object Properties

Properties that are not explicitly listed in the type definition, but are still allowed because of an index signature.

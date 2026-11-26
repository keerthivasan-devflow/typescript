## Example 1 - Merging Objects | Refer - /generics/02-object-generics.ts

```js
function expand(obj1: object, obj2: object): unknown {
  return Object.assign({}, obj1, obj2);
}

let target = expand(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
) as { name: string; age: number; gender: string };

console.log(target.name);
```

## Generic Utility Type Check

```js
type PlainObject<T> = T extends any[] ? never : T extends object ? T : never;

function mergeObjects<T extends object, U extends object>(
  obj1: PlainObject<T>,
  obj2: PlainObject<U>
) {
  return Object.assign({}, obj1, obj2);
}
```

## Parameters Explanation

```js
// Internal Structure or Working of Parameters
type Parameters<T extends (...args: any) => any> = T extends (
  ...args: infer P
) => any
  ? P
  : never;

```

T extends (...args: any) => any

This is a constraint: it says "T must be a function type."

If you try to pass a non-function type (like string or boolean), TypeScript will complain.

Conditional Type: T extends (...args: infer P) => any ? P : never

This is a conditional type that checks if T is a function type.

If yes, it uses infer P to capture the parameter list of the function as a tuple type.

If not, it resolves to never.

infer P

infer is a keyword that lets TypeScript "extract" part of a type.

Here, it extracts the parameter list of the function into a tuple P.

Result

If T is a function type, you get back a tuple of its parameter types.

If T is not a function type, you get never.

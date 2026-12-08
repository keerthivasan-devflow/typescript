## Generics

Generics are essentially placeholders for datatypes. They allow you to write flexible and reusable code that can work with different types of data without sacrificing the type-safety.

## Generics Constraints

It is powerful feature which allows us to define limitations on the types of data that can be used with generic code.

## Core Built‑in Generic Types

1. `Array<T>` - Represents a list of elements of type T. Example: `Array<number> or string[]`.
2. `Promise<T>` - Represents an asynchronous operation that resolves to type T. `Example: Promise<string>`.
3. `Map<K,V>` - A collection of key–value pairs where keys are of type K and values of type V.
4. `Set<T>` - A collection of unique values of type T.
5. `WeakMap<K,V> `- Similar to Map, but keys must be objects and are weakly referenced.
6. `WeakSet<T>` - Similar to Set, but only stores objects with weak references.

## Core Utility Generic Types
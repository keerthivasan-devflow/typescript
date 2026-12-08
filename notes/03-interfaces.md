## Interfaces

In TypeScript, type aliases and interfaces are highly similar and often interchangeable for defining object shapes. However, the core difference is that interfaces are open to extension via declaration merging, while type aliases are closed and can define any type, including primitives, unions, and tuples

- Interfaces are only for type declarations, not for creating actual runtime objects - just a compile-time contracts only.
- Unlike classes, interfaces don’t produce JavaScript code. They vanish after compilation — they’re just a contract that objects must follow.
- **Interfaces via Declaration Merging - Open / Closed Principle → You can declare multiple interfaces with the exact same name in the same scope and the compiler automatically merges them into a single unified interface.**

## Optional Methods vs Required Methods

1. Method Style Approach - `methodName(): string ` for required methods.
2. Function Property Style Approach - `methodName?: () => void` for optional methods.

## Types alias

- Type aliases can be used for primitives like string or more complex types such as objects and arrays to define types of a variables.
- Advanced features → Like mapped, conditional, and generic types will be supported by type alias.
- Declaration merging → Type aliases cannot be changed once declared → Throws duplicate identifier error

## Type Alias vs Interface → Key Differences

1. Extending → Both can be extended, but interfaces support declaration merging.
2. Unions/Intersections → Only type aliases support union and intersection types. This is not possible with interfaces directly. Interfaces can extend another interface, but that’s not the same as intersection — it’s hierarchical (Family Tree), not compositional (Lego Blocks).
3. Implements → Classes can implement either.
4. Recommendation → Use interface for objects, type for everything else.

## Method Style (Approach 1)

The compiler enforces that any implementing class must provide a method with that exact signature. The compiler checks that any class claiming to implement that interface must provide the exact methods like same name, same parameters, same return type. If you don’t, you’ll get a compile-time error.

- Think of this as a normal function inside the object.
- When you make a class, the function lives on the prototype (shared by all objects).
- Saves memory because every object doesn’t get its own copy.

## Function Property Style (Approach 2)

- Here, getRole is not a method but a property that stores a function. Each object gets its own copy of that function.
- It’s treated as a field holding a function reference, not a prototype method.
- Often written with arrow functions, so "this" is automatically bound.

## Key Differences

1. Method style → Shared function, good for common behavior.(Method style is like a school rulebook: one copy, everyone follows it.)

2. Function property style → Each object has its own function, useful when you want to lock this or customize per object. (Function property style is like a personal diary: each student writes their own version.)

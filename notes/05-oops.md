## Instance Properties

In TypeScript, every property you want to use on a class must be declared in the class definition for type safety. These are instance properties of the class. When you create a new object with new Products(), each instance gets its own name, price, and isAvailable. The initial values of the instance properties are defaults that can be overridden in the constructor.

In case you don't initialize the value of instance properties inside the constructor then typescript will throw compile-time error.

JS doesn’t care if you reference `this.product_name` without declaring it first; it just creates the property dynamically at runtime.

By default properties and methods of a class are public only.

## Read-only Property

Readonly properties can be initialized once and accessed outside the class, but they cannot be modified later in the program. They must be initialized either directly in the class definition or within the constructor.

You might think of them as similar to using the const keyword, but there’s an important distinction: const applies to variables, not to class properties.

Conversely, readonly is specifically designed for properties, interfaces, type aliases, arrays, tuples, and objects. It cannot be applied to standalone variables — in those cases, you should use const instead.

## Inheritance

- Inheritance allows us to create a new class based on existing class.
- Features → Avoid code duplication → Resuability → Promotes maintainability → makes our code more organized.

- Existing Class → `Base Class → Super Class → Parent Class`
- New Class → `Derived Class → Sub Class → Child Class`

## Derived Class Important Notes

- Always ensure that the derived class constructor accepts and forwards all parameters from the base class.
- Within the derived class constructor, always invoke the base class constructor using super(), passing along all the base class parameters.

## Method Overriding

- A subclass provides its own implementation of a method already defined in its parent class. JavaScript decides which method to call based on the object type at runtime. Therefore this is called runtime-polymorphism.
- Method overriding is fully supported through inheritance.

## Method Overloading

- Having multiple functions in the same scope with the same name but different parameter lists (different number or types of arguments).
- The compiler decides which function to call based on the arguments passed. This is compile-time polymorphism.

## What is a Getter?

A getter is defined using the get keyword inside an object or class.
It must have zero parameters.
It allows controlled access to internal data without exposing raw variables. This enforces `encapsulation`.
Properties defined with getters are accessor properties, not data properties. It can be accessed like any other properties.

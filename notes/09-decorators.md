## Decorators

Decorators are functions that receive metadata about the declaration they decorate. They can modify or change behaviour of the target class, method, property, or parameters.

Since decorator is a special function (prefixed with @) that can be attached to classes, methods, properties, or parameters at definition time. They are widely used in frameworks like Angular and NestJS for features such as dependency injection, routing, and validation.

- To enable decorators → you must add `"experimentalDecorators": true` to your tsconfig.json file.

## Decorator Factory

- Decorator factory is a function that returns a decorator function. They provide a way to create decorators that can be customized based on the configuration options or parameters. This allows more flexibility and reusability in your decorators.
- Decorator composition means that multiple decorators can be applied;

- **Decorator Factory → They are evaluated and executed in the same order like top-down approach.**
- **Decorator Function → They are evaluated top-down but executed bottom-up approach, similar to function composition.**
- Class Decorators - Bottom-up
- Property Decorators | Method Decorators - Top-down
- Parameters - Left-To-Right
- Inside class decorators first will be executed. Eventually outside class decorators will be executed.

## Difference Between Decorator Function vs Decorator Factory

1. Decorator Function
   - Decorators are functions that receive metadata about the declaration they decorate. They can modify or change behaviour of the target class, method, property, or parameters.
   - This will be invoked without explicitly calling it — just define `@Example`. Here You cannot pass data to a decorator.
2. Decoratory Factory
   - Decorator factory is a function that returns a decorator function. They provide a way to create decorators that can be customized based on the configuration options or parameters. This allows more flexibility and reusability in your decorators.
   - This will be invoked explicity and can pass few parameters.

## Usecases of different types of decorators in typescript

1. Class decorators - Run once when the class is defined. Can modify or replace the constructor.
2. Method decorators - Wrap or replace a method implementation. Useful for logging, memoization, validation, access controls, retries.
3. Accessors decorators - Intercept reads/writes to a property. Often used for validation or metadata and caching
4. Property decorators - Provide metadata about parameters, often used in frameworks for dependency injection.
5. Parameter decorators - Applied to method parameters. Useful for frameworks that need metadata about arguments (e.g., routing, validation).

## Questions

1. What is decorator or decorator function?
2. What id decorator factory?
3. Difference between decorator function vs decorator factory
4. What is decorator composition?
5. Order of execution → decorator factory vs decorator function

## Why TypeScript infers `any` for an uninitialized variables

If you declare a variable without initialization and without a type annotation. The compiler infers the `x` as type `any`. This is because typeScript cannot guess whether you intend `x` to be string | undefined, number | undefined, or something else. So it falls back to `any`.

## Why TypeScript doesn’t infer `undefined`

If you annotate a variable as `undefined` - that would freeze the variable into a useless state. Those variables would be locked into only ever holding undefined.

Developers often intend to assign a value later, so `any` is chosen as a flexible default.

## "strictNullChecks": false

- null and undefined are treated as valid values for all types even if you declared a variable with an explicit type.

## "strictNullChecks": true

- null and undefined are treated as distinct types that must be explicitly included in unions.

## Why It Matters

- Catches runtime bugs at compile time → You can’t accidentally call methods on null or undefined.
- Forces explicit handling → You must use type narrowing, optional chaining, or type assertions.
- Better API safety → Functions and libraries encode undefined in return types, preventing false assumptions.

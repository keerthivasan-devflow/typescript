// Constructs a tuple type from the types used in the parameters of a function

// Important Note or Key Considerations
// 1. Overloaded functions: Parameters<T> only captures the last overload signature, not all overloads.
// 2. No parameters: Returns an empty tuple [].
// 3. Non-function types: Returns never.

type T0 = Parameters<never>; // never

type T1 = Parameters<any>; // unknown[]

type T2 = Parameters<() => string>; // []

type T3 = Parameters<(x: number, y: number) => {}>; // [x: number, y: number]

type User = {
  firstname: string;
  lastname: string;
  age: number;
};

type T4 = Parameters<(user: User) => {}>;



// Extract<Type, Union>

type T0 = Extract<"a" | "b" | "c", "a" | "f">;
// output: type T0 = "a";

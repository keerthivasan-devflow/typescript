// Exclude<UnionType, ExcludedMembers>

type T0 = Exclude<"a" | "b" | "c", "a">;
// output: type T0 = "b" | "c";

type T1 = Exclude<"a" | "b" | "c", "a" | "b">;
// output: type T1 = "c";

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };

type T3 = Exclude<Shape, { kind: "circle" }>;

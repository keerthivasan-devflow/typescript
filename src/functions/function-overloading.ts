type NumberORString = number | string;

function sum(a: number, b: number): number;
function sum(a: string, b: string): string;
function sum(a: number, b: string): string;
function sum(a: string, b: number): string;
function sum<T>(a: NumberORString, b: NumberORString) {
  return typeof a === "string" || typeof b === "string" ? `${a} ${b}` : a + b;
}
sum(10, 20);
sum("Hello", "Alexander").split("");

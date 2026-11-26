// Note: Not a best practice (not recommended also) → Therefore, use the type alias
// interface AlgebraTypes {
//   (x: number, y: number): number;
// }

type AlgebraTypes = (x: number, y: number) => number;

let algebra: AlgebraTypes = (x: number, y: number) => {
  return x + y + 2 * x * y;
};

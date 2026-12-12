// Example 1
// This function is generic — it works with arrays of any data type.
// Whatever type of array is passed in, the same type is returned as output.

function interchange<T>(arr: T[], index1: number, index2: number): T[] {
  return arr;
}
console.log(interchange([10, 20, 30, 40], 2, 3));
console.log(interchange(["apples", "grapes", "banana"], 1, 2));

// Example 2
function swap<T>(arr: T[], firstIndex: number, secondIndex: number): T[] {
  if (
    firstIndex < 0 ||
    firstIndex >= arr.length ||
    secondIndex < 0 ||
    secondIndex >= arr.length
  ) {
    throw new Error("Invalid range of indices");
  }

  [arr[firstIndex]!, arr[secondIndex]!] = [arr[secondIndex]!, arr[firstIndex]!];
  return arr;
}

console.log(swap([10, 20, 30], 1, 2));
console.log(swap(["apples", "oranges", "grapes"], 0, 2));

namespace App {
  export let name = "Vijay";

  export function greet() {
    console.log("Welcome " + name);
  }

  export function unpack<T>(arr: T[]) {
    for (let value of arr) {
      console.log(value);
    }
  }
}

// Code Explanation: When I try to log "target.name", it results in a compile‑time error. WHY?
// The compile-time error occurs because object in typeScript is too generic — it only guarantees "this is not a primitive".
// Therefore it does not guarantee that name or any property exists.
// Note: You can even pass an array -  ["apples", "oranges"]. Typescript will not throw error.

// Example 1
// Note: Hovering over the "mergeObjects" function shows that it returns an "object".
function mergeObjects(obj1: object, obj2: object) {
  return Object.assign(obj1, obj2);
}

let target = mergeObjects(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target);
// console.log(target.name); // Error occurs now

// Example 2
// Generics allow T to represent any datatype, but when using Object.assign(), the target must specifically be an empty object.
// However, to ensure that T always represents an "object" — use "extends" keyword constraint.
// Hovering over "combineObjects" indicates that it returns "T & U".
// Drawback → Here the obj1 is modified in-place. If it used anywhere else — possibly causing subtle bugs.
// The type parameter U is generic and can hold any value. While this doesn’t raise errors, it should be restricted to accept only objects.
// Note — object(all lowercase letters) vs Object(Global constructor which will allow all datatypes)
function combineObjects<T extends object, U>(obj1: T, obj2: U) {
  return Object.assign(obj1, obj2);
}

let target1 = combineObjects(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target1);
console.log(target1.name);

// Example 3: This is a safer-approach in real-time projects.
// It creates a new object instead of modifying obj1. This avoids side effects where the original input gets unexpectedly changed.
// You can safely reuse obj1 and obj2 later without worrying they’ve been altered.
function combineObjects2<T, U>(obj1: T, obj2: U): T & U {
  return Object.assign({}, obj1, obj2);
}

let target2 = combineObjects2(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target2);
console.log(target2.name);

// Example 4: The issue is that — even though T extends object and U extends object,
// arrays are also considered objects in typeScript, so they get accepted silently.
function combineObjects3<T extends object, U extends object>(obj1: T, obj2: U) {
  return Object.assign({}, obj1, obj2);
}

let target3 = combineObjects3({ name: "Iswarya", age: 28 }, [
  "apples",
  "oranges",
  "banana",
]);

// Solution 1: Record<string, unknown>
type MergeObjects = <
  T extends Record<string, unknown>,
  U extends Record<string, unknown>,
>(
  obj1: T,
  obj2: U,
) => T & U;

const combineObjects4: MergeObjects = (obj1, obj2) => {
  return Object.assign(obj1, obj2);
};

let target4 = combineObjects4({ name: "Sneha", gender: "female" }, [
  "apples",
  "oranges",
]);

console.log(target4);
console.log(target4.name);

// Solution 2: Using type-alias along with length property
type NonArrayObject = object & { length?: never };

function mergeobjects<T extends NonArrayObject, U extends NonArrayObject>(
  obj1: T,
  obj2: U,
): T & U {
  return Object.assign(obj1, obj2);
}

let target5 = mergeobjects({ name: "Sneha", gender: "female" }, [
  "apples",
  "oranges",
]);

console.log(target5);
console.log(target5.name);

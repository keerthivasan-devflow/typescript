// Case 1: Problem — "object" type
// The error occurs because you have used the "object" type, which only tells typeScript that the parameter
// must be a non-primitive value. It does not guarantee the existence of any specific property, such as name.
// The "object" type does not provide information about the object's properties.

// Note: TypeScript will not throw an error when passing an array because arrays are also non-primitive objects.

function mergeObjects(obj1: object, obj2: object) {
  return Object.assign(obj1, obj2);
}

let target = mergeObjects(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target);
// console.log(target.name); // Error occurs now

// Case 2
// Generics allow T to represent any data type. However, Object.assign() expects an object as its target. The target must
// be an empty object. To ensure that T always represents an "object" — use "extends" keyword constraint.
// Drawback → Here the obj1 is modified in-place which may cause unintended side effects if obj1 is reused elsewhere.
// The type parameter U is generic and can hold any value so it should be restricted to accept only objects.
function combineObjects<T extends object, U>(obj1: T, obj2: U) {
  return Object.assign(obj1, obj2);
}

let target1 = combineObjects(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target1);
console.log(target1.name);

// Case 3
// Note: Why is there no error?
// Arrays are also objects. U has no constraint.
// Therefore, it can represent any data type, including strings, numbers, arrays, and objects.
combineObjects([10, 20], "Hello");

// Case 4: Safer Approach for Real-World Projects

// Creates a new object instead of modifying "obj1" in-place, avoiding unintended side effects.
// Both obj1 and obj2 can be safely reused elsewhere without modification.

// Limitation: The generic types T and U should be appropriately constrained using "extends object"
// to ensure that only non-primitive values are accepted.
function combineObjects2<T, U>(obj1: T, obj2: U): T & U {
  return Object.assign({}, obj1, obj2);
}

let target2 = combineObjects2(
  { name: "Iswarya", age: 28 },
  { name: "Sneha", gender: "female" },
);

console.log(target2);
console.log(target2.name);

// Case 5: The issue is that — Even with T extends object and U extends object, arrays are still accepted.
function combineObjects3<T extends object, U extends object>(obj1: T, obj2: U) {
  return Object.assign({}, obj1, obj2);
}

let target3 = combineObjects3({ name: "alice", age: 28 }, [10, 20, 30]);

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

let target4 = combineObjects4({ name: "alice", gender: "male" }, [10, 20]);

console.log(target4);
console.log(target4.name);

// Solution 2: Use "type alias"
// 1. An object without a length property is accepted.
// 2. An object with a length property is rejected.
// This constraint only excludes arrays but accepts Date(), Set(), Map() because they do not have a length property.
type NonArrayObject = object & { length?: never };

function mergeobjects<T extends NonArrayObject, U extends NonArrayObject>(
  obj1: T,
  obj2: U,
): T & U {
  return Object.assign(obj1, obj2);
}

let target5 = mergeobjects({ name: "alice", gender: "male" }, [10, 20]);

console.log(target5);
console.log(target5.name);

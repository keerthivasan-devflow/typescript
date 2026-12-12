// Falls back to different datatype
// 1. No annotation! No default value! = "any"
// 2. Default value = parameter type will be inferred based on default values but it applies 
// when the argument is undefined or omitted.

// Example 1: Function with a single parameter
// Problem 1: Why parameter "a is an optional and number" type?

// If you call temp1(20) → then a = 20.
// If you call temp1() with no arguments → then a = 10.
// If you call temp1(undefined) → then also default applies → a = 10.
// So effectively, a is always a number unless you explicitly pass something else like a string.
// And also a is an optional parameter because it can be omitted.
function temp1(a = 10) {
  return a;
}

console.log(temp1());
console.log(temp1(undefined));
console.log(temp1(20));

// Example 2: Function w/ two parameters
// Problem 2: "a: number | undefined and b: any" - why so?

// By definition, the function expects two parameters: When invoking it, you should always supply two arguments.
// For the first parameter, you may explicitly pass "undefined" then default value will be applied.

// if you call temp2(100, 200) → then a = 100 and b = 200.
// if you call temp2(undefined, 200) → then a = 10 and b = 100.
// if you call temp2(100) → then a = 100 and b = undefined.

function temp2(a = 10, b) {
  return a;
}

temp2(100, 200);
temp2(undefined, 200);

// You cannot place a required parameter after an optional one. This error comes from a fundamental rule 
// in TypeScript function parameter ordering but safer alternative is - default value.
function student(name: string ="kvasan", age: number): void {
  console.log(`Hello ${name}, age ${age}`);
}

// Golden Rule: default ≠ optional when the parameter isn’t last.

// Example 3: Function w/ multiple parameters
// Problem 3: Why are all three parameters treated as optional?

// This function is declared with three parameters.
// The first parameter has a default value, so it can be omitted or set to undefined.
// Parameters b and c are optional as well, meaning all three can be skipped when calling the function.
// The second parameter is explicitly marked as optional.
// The third parameter also has a default value, making it optional as well.

function temp3(a = 10, b?: number, x = 200) {
  return a;
}

// Here, only "c" is optional because it has a default value and since this is the last parameter.
function temp4(a: number, b: string, c = "root") {
  return a;
}

// Even though "b" has a default value, it is not treated as optional because it appears in the middle of the parameter list.
// You cannot omit it positionally, but you can pass "undefined".
function temp5(a: number, b = true, c: number) {
  return a;
}

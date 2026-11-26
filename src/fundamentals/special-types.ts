let temp: any;
temp = 10;
temp = "welcome";
temp = true;

let placeholder: unknown;
placeholder = 10;
placeholder = "welcome";

let text: string;
text = temp; // No error! due to "any" type
// text = placeholder; // Error! due to "unknow type" whose value is not assignable to "string" datatype.
if (typeof placeholder === "string") {
  text = placeholder;
}

// Example: Type Assertion
let str: string = placeholder as string;

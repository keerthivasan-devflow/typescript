// Example 1 - Intersection Type w/ primitive datatypes
type StringOrNumber = string | number;
type NumberOrBoolean = number | boolean;
type CommonType = StringOrNumber & NumberOrBoolean;

// Note: Resolves to number type only
let value: CommonType = 100;
value = 500;
// value = false; // will throw an error

// Example 2 - Intersection Type w/ non-primitive datatypes like an objects.
type user = {
  username: string;
  password: string;
};

type admin = {
  username: string;
  role: string;
  hasAccess: boolean;
};

type Proactive = user & admin;

let root: Proactive = {
  username: "kvasan",
  password: "******",
  role: "admin",
  hasAccess: true,
};

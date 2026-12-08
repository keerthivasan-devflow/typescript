// Example 1: An index signature - It allows to add any other additional properties in the object.
// Properties that are not explicitly listed in the type definition, but are still allowed because of an index signature.
type UserType = {
  name: string;
  age: number;
  [key: string]: any;
};

const admin: UserType = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  hasPrivilege: true,
};

// Example 2: Type assertions
const developer: UserType = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  hasPrivilege: false,
} as UserType;

// Example 3: Assignment via intermediate variable (or) Structural compatibility escape hatch
type User1 = {
  name: string;
  age: number;
};

const user1 = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

const user2: User1 = user1;

// Example 1: An index signature - It allows to add any other additional properties in the object.
type User = {
  name: string;
  age: number;
  [key: string]: any;
};

const rootUser: User = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  hasPrivilege: true,
};

// Example 2: Type assertions
const agentUser: User = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  hasPrivilege: false,
} as User;

// Example 3: Assignment via intermediate variable (or) Structural compatibility escape hatch
type User1 = {
  name: string;
  age: number;
};

const user2 = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

const user3: User1 = user2;

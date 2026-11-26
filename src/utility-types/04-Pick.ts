// Pick<Type, Keys>
// where keys can be string literal or union of string literals when you want to pick multiple keys

type Person = {
  name: string;
  age: number;
  email: string;
  isAdmin: boolean;
};

type ContactInfo = Pick<Person, "name" | "email">;

const contact: ContactInfo = {
  name: "Alice",
  email: "alice@example.com",
};

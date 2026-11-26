// Omit<Type, Keys>
// where keys can be string literal or union of string literals when you want to omit multiple keys

type Person = {
  name: string;
  age: number;
  email: string;
  isAdmin: boolean;
};

type ContactInfo = Omit<Person, "email">;

const contact: ContactInfo = {
  name: "Alice",
  age: 34,
  isAdmin: true,
};

// Since obj is typed as object, TypeScript has no information about what properties exist or what their types are.
// With no type information, the compiler would have to assume the result could be anything → that’s the 'any' type.

// Example 1: This is actual problem - No index signature with a parameter of type 'string' was found on type '{}'
// Because object type is too generic in nature once again.
function university(obj: object, key: string) {
  return obj[key];
}

// Example 2: This is a perfect solution for the above.
function hospital<T extends object, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

let details = {
  name: "Frontline hospital",
  location: "trichy",
  landmark: "near by anna silai",
  doctor: "Radha Krishnan",
};

let output1 = hospital(details, "name");
let output2 = hospital(details, "city");
console.log(output1);

// Example 2: If the shape of the object is known upfront, you can explicitly define it using a type alias
// and use that type in the function instead of using generics. (Refer → type-narrowing.ts)

interface MovieType {
  movie: string;
  year: number;
  rating: number;
  oscarWinner: boolean;
}

let movies = {
  movie: "Interstellar",
  year: 2014,
  rating: 8.7,
  oscarWinner: false,
};

function movieRelease(obj: MovieType, key: keyof MovieType) {
  console.log(obj[key]);
}
movieRelease(movies, "rating");
movieRelease(movies, "actor");

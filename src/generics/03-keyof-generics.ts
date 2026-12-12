// Case 1
function university(obj: object, key: string) {
  return obj[key];
}

// Case 2: "keyof" constraint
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
// and use that type in the function instead of using generics.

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

// Example 1: Type Narrowing - Type Gaurd - "typeof"
// Note: This is a best practice for primitive datatypes.
function printStatus(message: string, statusCode: string | number) {
  if (typeof statusCode === "string") {
    console.log(`${message} and status code - ${statusCode.trim()}`);
  } else {
    console.log(`${message} and status code - ${statusCode}`);
  }
}

printStatus("Page Not Found", 404);
printStatus("Page Not Found", "404");
printStatus("Data Fetched Successfully", " 200");

// Example 2: Type Narrowing - Type Gaurd - "Generic Utility Checks"
// Note: This is a best practice for non-primitive datatypes.

// function checkResponse(message: string, response: object) {
// function checkResponse(message: string, response: Record<string, unknown>) {

// You know the exact shape? → use ResponseType2 directly.

// You want to accept ResponseType2 + additional properties and preserve those properties through the function?
// → use T extends ResponseType2.

type ResponseType2 = {
  firstname: string;
  lastname: string;
};

function checkResponse<T extends ResponseType2>(
  message: string,
  data: T extends any[] ? never : T,
) {
  console.log(message);
  console.log(Object.keys(data));
  console.log(data?.firstname);
}

checkResponse("Fecthe data successfully", {
  id: 155621,
  firstname: "Fero",
  lastname: "Daniel",
  isAdmin: true,
  location: "chennai",
});

// checkResponse("Fecthe data successfully", ["apples", "oranges", "grapes"]);

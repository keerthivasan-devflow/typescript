// Type narrowing is the process of reducing a variable's possible types to a more specific type
// based on certain conditions.

// Type guards are conditions or checks that help to determine the actual type of a variable.
// They provide a way to perform type narrowing.

// Case 1: "typeof" type guard — This is a best practice for primitive datatypes.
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

// Case 2: "instanceof" type guard — Used to check whether an object belongs to a particular class.
// "instanceof" becomes useful when a variable or function parameter can hold instances of multiple
// classes and you need to determine which one you're working with.
class Car {
  drive() {
    console.log("Car is driving");
  }
}

class Bike {
  ride() {
    console.log("Bike is riding");
  }
}

function startVehicle(vehicle: Car | Bike) {
  if (vehicle instanceof Car) {
    vehicle.drive();
  } else {
    vehicle.ride();
  }
}

const car = new Car();
const bike = new Bike();

startVehicle(car);
startVehicle(bike);

// Case 3: "Generic Utility Check" — This is a best practice for non-primitive datatypes.

// function checkResponse(message: string, response: object) {
// function checkResponse(message: string, response: Record<string, unknown>) {

// You know the exact shape? → use ResponseType directly.

// You want to accept ResponseType2 + additional properties and preserve those properties through the function?
// → use T extends ResponseType2.

type ResponseType = {
  firstname: string;
  lastname: string;
};

function checkResponse<T extends ResponseType>(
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

export {};

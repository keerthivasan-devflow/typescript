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

const car = new Car();
const bike = new Bike();

car.drive();
bike.ride();

// function startVehicle(vehicle: Car | Bike) {
//   if (vehicle instanceof Car) {
//     vehicle.drive();
//   } else {
//     vehicle.ride();
//   }
// }

// startVehicle(car);
// startVehicle(bike);

export {};

// Note: The variable target will hold a reference to the User class — meaning the class itself (not an instance) is stored.
function Logger(target: Function) {
  console.log("Logger...");
  console.log(target);
}

// Note: This decorator function is executed automatically at runtime, even without creating an instance of the class.
// It runs first, and only afterward the constructor is invoked when an instance is created.
@Logger
class User {
  constructor() {
    console.log("constructor is invoked!");
  }
}

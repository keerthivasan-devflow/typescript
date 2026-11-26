function LoggerDecorator(msg: string) {
  return function (target: Function) {
    console.log(msg);
  };
}

@LoggerDecorator("Logger Decorator")
class User {
  constructor() {
    console.log("constructor is invoked!");
  }
}

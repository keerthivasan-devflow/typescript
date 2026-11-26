function LoggerDecorator(msg: string) {
  console.log("Logger Factory Function");
  return function (target: Function) {
    console.log(msg);
  };
}

function Template(template: string, elementId: string) {
  console.log("Template Factory Function");
  return function (target: any) {
    console.log("Template Logger...");
    let container = document.getElementById(elementId);
    if (container) {
      container.innerHTML = template;
    }

    let u = new target();
    let h2 = document.querySelector("h2");
    if (h2) {
      h2.textContent = u.username;
    }
  };
}

@LoggerDecorator("Logger Decorator...")
@Template("<h2>Dynamic Header</h2>", "container")
class User {
  username: string = "Lakshashree";
  age: number = 20;
  constructor() {
    console.log("constructor is invoked!");
  }
}

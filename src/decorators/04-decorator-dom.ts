// Example: Decorator Factory For DOM Manipulation
function Template(template: string, elementId: string) {
  return function (target: any) {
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

@Template("<h2>Dynamic Header</h2>", "container")
class User {
  username: string = "Lakshashree";
  age: number = 20;
  constructor() {
    console.log("constructor is invoked!");
  }
}

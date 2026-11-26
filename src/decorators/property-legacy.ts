// Example: Property Decorators

function InstancePropertyDecorator(target: any, property: string) {
  console.log("Instance Property Decorator Function");
  console.log("Instance Property Target : ", target);
  console.log("Instance Property Name : ", property);
}

function StaticPropertyDecorator(target: any, property: string) {
  console.log("Static Property Decorator Function");
  console.log("Static Property Target : ", target);
  console.log("Static Property Name : ", property);
}

// This example uses a property decorator on an instance field.
// In older versions of TypeScript, property decorators received two parameters:
// target = the prototype object (For instance properties) or constructor function (For static properties)
// property = the name of the property as a string.

// In TypeScript 5 and later, property decorators no longer use (target, propertyKey).
// Instead, they receive:
// initialValue = the initial value of the property
// context = ClassFieldDecoratorContext object that provides metadata (such as the property name, whether it’s static, etc.)

class Product {
  @StaticPropertyDecorator
  static count: number = 0;

  @InstancePropertyDecorator
  name: string = "";
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}
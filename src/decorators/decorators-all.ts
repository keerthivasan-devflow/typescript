function ClassDecorator(context: ClassDecoratorContext) {
  console.log("Class Decorator");
}

function InstancePropertyDecorator(
  initialValue: string,
  context: ClassFieldDecoratorContext,
) {
  console.log("Instance Property Decorator");
}

function StaticPropertyDecorator(
  initialValue: number,
  context: ClassFieldDecoratorContext,
) {
  console.log("Static Property Decorator");
}

function AccessorDecorator(
  value: (this: Product) => string,
  context: ClassGetterDecoratorContext,
) {
  console.log("Accessor Decorator");
}

function MethodDecorator(
  value: Function,
  context: ClassMethodDecoratorContext,
) {
  console.log("Method Decorator");
}

function ParameterDecorator(value: unknown, context: any) {
  console.log("Parameter Decorator");
}

@ClassDecorator
class Product {
  @InstancePropertyDecorator
  name: string = "";

  price: number;

  @StaticPropertyDecorator
  static count: number = 0;

  @AccessorDecorator
  get output() {
    return "Getter Function";
  }

  @MethodDecorator
  calculateTotal(@ParameterDecorator tax: number): number {
    return this.price + tax;
  }

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

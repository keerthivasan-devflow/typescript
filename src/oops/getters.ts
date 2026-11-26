
class CalculateAge {
  private _age: number;

  constructor(a: number) {
    this._age = a;
  }

  get age(): number {
    return this._age * 10;
  }
}

let ageCalc = new CalculateAge(10);
console.log(ageCalc.age);

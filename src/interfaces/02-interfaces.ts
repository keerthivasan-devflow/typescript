// Note: This interface will be vanished while compiled to javascript code. You'll no longer be able to see it!

interface Roles {
  getRole(): string;
}

interface Profile extends Roles {
  fname: string;
  lname: string;
  readonly company: string;
  mobile?: number;
  email?: string;

  getFullName(): string;
  greet(): void;
}

class Faculty implements Profile {
  company: string = "Google";
  constructor(
    public fname: string,
    public lname: string,
  ) {}

  getFullName(): string {
    return `${this.fname} ${this.lname}`;
  }

  greet(): void {
    console.log("Faculty - " + this.getFullName());
  }

  getRole(): string {
    return "Faculty Role";
  }
}

class Professor implements Profile {
  company: string = "Google";
  constructor(
    public fname: string,
    public lname: string,
  ) {}

  getFullName(): string {
    return `${this.fname} ${this.lname}`;
  }

  greet(): void {
    console.log("Professor - " + this.getFullName());
  }

  getRole(): string {
    return "Professor Role";
  }
}

// Important note: TypeScript only checks that the class structurally matches the interface.
// It doesn’t force the class property itself to be declared readonly → That means
// If a class has all the properties and methods required by an interface — even if the modifiers such as
// readonly, public, etc. don’t match exactly, typescript don't care about it.

// Therefore, You would need to define the 'Profile' type to an instance of a class. Then readonly property gets enabled.
let faculty: Profile = new Faculty("Ashok", "Kumar");
let professor: Profile = new Professor("Deepak", "Krishna");

// For debugging purpose → whether or not company name is accessible
// faculty.company = "Facebook";
// console.log(faculty);
// console.log(professor);

// Example 1: Explicit Invocation Call → No Asbtraction → Less Flexible
// faculty.greet();
// professor.greet();

// Example 2: Abstraction → Reusability → Polymorphism
function welcome(profile: Profile) {
  profile.greet();
}

welcome(faculty);
welcome(professor);

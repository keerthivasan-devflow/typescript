// Important Note:
// If only the Faculty class implements both Profile and User, then only Faculty is required to define the getRole() method.
// In contrast, if you follow the first approach where both Faculty and Professor implement Profile (which extends Roles), then both classes must provide an implementation of getRole().
// The choice of approach determines whether getRole() is enforced for just one class or for all classes that implement Profile.

// Example 1: Approach 1 - Exending Interfaces → Interfaces
interface Roles {
  getRole?: () => string;
}

interface Profile extends Roles {
  firstname?: string;
  lastname?: string;
  readonly company?: string;
  mobile?: number;
  email?: string;

  getFullName(): string;
  greet(): void;
}

// Example 2: Approach 2 - Extending Interfaces via Class
interface Profile {
  firstname?: string;
  lastname?: string;
  readonly company?: string;
  mobile?: number;
  email?: string;

  getFullName(): string;
  greet(): void;
}

interface Roles {
  getRole?: () => string;
}

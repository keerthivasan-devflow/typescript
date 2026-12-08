// Key Characteristics of Tuples

// 1. Fixed length - The number of elements is predetermined but when you try to push elements - There will be no error!
// 2. Positional typing - Each index has its own type.
// 3. Type safety - TypeScript enforces correct types at each position.
// 4. Optional elements - You can mark trailing elements as optional but it must be at the end of the tuple definition.
// 5. Rest elements - Tuples can capture variable-length tails with a defined type.
// 6. Readonly tuples - Prevent modification of tuple elements.
// 7. Use cases - Function return values or React hooks.

// Example 1: Fixed Length
let admin: [string, number] = ["kevasan", 174640];
admin.push(10);
console.log(admin);

// Example 2: Optional Elements
let product: [string, number, string?] = ["laptop", 75000];

// Example 3: Rest Elements
let subjects: [string, ...number[]] = ["social science", 85, 90, 95];

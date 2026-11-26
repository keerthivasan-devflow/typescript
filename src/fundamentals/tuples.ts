// Example 1: Fixed Length
let admin: [string, number] = ["kevasan", 174640];
admin.push(10);
console.log(admin);

// Example 2: Optional Elements
let product: [string, number, string?] = ["laptop", 75000];

// Example 3: Rest Elements
let subjects: [string, ...number[]] = ["social science", 85, 90, 95];

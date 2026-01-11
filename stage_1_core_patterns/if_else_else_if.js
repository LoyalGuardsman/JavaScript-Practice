// Basic syntax
if (condition) {
  // code
} else if (anotherCondition) {
  // code
} else {
  // code
}

// Ternary operator (like Python's conditional expression)
const result = age >= 18 ? "adult" : "minor";

// Short-circuit evaluation
const name = userName || "Guest";  // Like Python's: name = userName or "Guest"
const value = isValid && data;     // Like Python's: value = isValid and data


// Create a function that categorizes a number
function categorizeNumber(num) {
  // Return "positive even", "positive odd", "negative even", 
  // "negative odd", or "zero"
  // Handle non-numbers by returning "not a number"
}

// Test cases
console.log(categorizeNumber(4));    // "positive even"
console.log(categorizeNumber(-3));   // "negative odd"
console.log(categorizeNumber(0));    // "zero"
console.log(categorizeNumber("hi")); // "not a number"


// const vs var vs let 

var oldWay = "don't use this";      // Function-scoped, hoisted, can redeclare
let modernWay = "use for variables"; // Block-scoped, can reassign
const bestWay = "use by default";    // Block-scoped, cannot reassign

// const - Constant Reference
const name = "Alice";
name = "Bob";  // ❌ ERROR: Assignment to constant variable

const numbers = [1, 2, 3];
numbers.push(4);     // ✅ OK: mutating the array is fine
numbers = [5, 6];    // ❌ ERROR: can't reassign the reference

const person = { name: "Alice" };
person.name = "Bob";      // ✅ OK: mutating object properties
person.age = 30;          // ✅ OK: adding properties
person = { name: "Bob" }; // ❌ ERROR: can't reassign

// Think of const like this: The binding is constant, not necessarily the value.

// Python equivalent concept:
// const is like a variable that points to an object
# person = {"name": "Alice"}  # you can't do: person = something_else
# but you CAN do: person["name"] = "Bob"

// Don't use var its the old way.

// Use const (90% of the time)
const PI = 3.14159;
const userName = "Alice";
const users = [];        // array reference won't change
const config = {         // object reference won't change
  apiUrl: "https://api.example.com",
  timeout: 5000
};

// Even in loops when the variable is recreated each iteration
for (const user of users) {
  console.log(user);  // 'user' is const within each iteration
}

users.forEach((user) => {
  const processedUser = transform(user);  // const, not reassigned
  console.log(processedUser);
});

// Use let (when you need reassignment)

let count = 0;
for (let i = 0; i < 10; i++) {  // 'i' needs to change
  count += i;
}

let result;
if (condition) {
  result = "yes";
} else {
  result = "no";
}

let accumulator = 0;
while (accumulator < 100) {
  accumulator += 10;
}
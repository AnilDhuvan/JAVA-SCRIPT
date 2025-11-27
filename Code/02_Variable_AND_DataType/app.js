// ### Value, Variable and Data Types
// Value: Information ya data (ex: 10, "hello", true)
// Variable: Ek container jisme value store hoti hai (ex: let x = 10;)
// Data Type: Batata hai ki variable me kis type ka value hai (number, string, boolean, etc.)

// Example
let studentName = "Anil"; // String type value
let studentAge = 22; // Number type value
let isActive = true; // Boolean type value

// ### Variable define using var, let, const

// var
// - Function scoped
// - Re-declare & update allowed
// - Hoisted (upar le jaata hai lekin(define krne se phle assess kr skte h) value undefined hoti hai)
console.log(a);
var a = 10;
var a = 20; // re-declare possible
a = 30; // update possible

console.log(a);

// let
// - Block scoped
// - Re-declare NOT allowed
// - Update allowed
// - Hoisted hota hai lekin "temporal dead zone" me rehta hai (use karne se error aata hai)
let b = 40;
// let b = 50;  error (redeclaration not allowed)
b = 60; // update possible
console.log(b);

// const
// - Block scoped
// - Re-declare NOT allowed
// - Update NOT allowed
// - Value assign karna compulsory hota hai
const c = 70;
// c = 80;  error (update not allowed)

console.log(c);

// Data Type
// ### Difference between Primitive and Non-Primitive Data Types ?
// Primitive:
//  - Immutable (change nahi hote)
//  - Copy by value (direct value copy hota hai)
//  - Ex: Number, String, Boolean, Undefined, Symbol, BigInt
//
// Non-Primitive:
//  - Mutable (change ho sakte hain)
//  - Copy by reference (address copy hota hai, actual value nahi)
//  - Ex: Object, Array, Function

// ### Primitive Data Types
let num = 100; // Number
let str = "Hello World"; // String
let und; // Undefined (jab value assign nahi hoti)
let bool = false; // Boolean
let sym = Symbol("id"); // Symbol (unique identifier)
let bigNum = 123456789012345678901234567890n; // BigInt (bade numbers ke liye)
let sm = null; // null type

console.log("***Primitive data Type****");
console.log(typeof num);
console.log(typeof str);
console.log(typeof und);
console.log(typeof bool);
console.log(typeof sym);
console.log(typeof bigNum);
console.log(sm);
console.log("*********");

// ### Non-Primitive Data Types
let obj = { name: "Anil", age: 22 }; // Object
let arr = [10, 20, 30]; // Array (object ka hi type hai)
function greet() {
  // Function
  return "Hello from function!";
}

console.log("***NON- Primitive data Type****");
console.log(obj.name + " " + obj.age);
console.log(typeof arr);
console.log(greet());
console.log("*********");

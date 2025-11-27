//  JavaScript Array – Complete Explanation
// Array kya hota hai?

//  JavaScript me Array ek ordered collection hota hai jisme multiple values store kar sakte ho—number, string, boolean, object, function…sab kuch.

// Example:

//   let arr = [10, 20, 30, 40];

// Index 0 se start hota hai →
// 10 → index 0, 20 → index 1, …

//  Array Create Karne ke 2 Tareeke
// 1. Literal way (Sabse zyada use hota hai)
//    let arr = [1, 2, 3];

// 2. Using Array constructor
// let arr = new Array(1, 2, 3);

// 🔥 Most Important Array Properties
// 1. length

// Array me kitne elements hain:

// let a = [10, 20, 30];
// console.log(a.length); // 3

// 🟩 Array Predefined Methods
// 🔴 1. push()

// Array ke end me element add karta hai.

// let a = [1, 2];
// a.push(3);
// console.log(a); // [1, 2, 3]

// 🔴 2. pop()

// Last element delete karta hai.

// let a = [1, 2, 3];
// a.pop();
// console.log(a); // [1, 2]

// 🔴 3. unshift()

// Array ke starting me element add karta hai.

// let a = [2, 3];
// a.unshift(1);
// console.log(a); // [1, 2, 3]

// 🔴 4. shift()

// First element remove karta hai.

// let a = [1, 2, 3];
// a.shift();
// console.log(a); // [2, 3]

// 🔴 5. splice(start, deleteCount, item1, item2…)

// Add / Remove / Replace → sab kuch karta hai.

// Example 1: Remove
// let b = [10, 20, 30, 40];
// b.splice(1, 2);
// console.log(b); // [10, 40]

// Example 2: Replace
// let c = [10, 20, 30];
// c.splice(1, 1, 200);
// console.log(c); // [10, 200, 30]

//Example 3: Splice(statrt, delete count, Insert) ,
// let a = [10, 30];
// a.splice(1, 0, 20);
// console.log(a); // [10, 20, 30]

// 🔴 6. slice(start, end)

// Part of array (new array return karta hai).

// let a = [1, 2, 3, 4, 5];
// console.log(a.slice(1, 4)); // [2, 3, 4]

// 🔴 7. concat()

// Do arrays ko jodna.

// let a = [1, 2];
// let b = [3, 4];
// console.log(a.concat(b)); // [1,2,3,4]

// 🔴 8. indexOf()

// Element ka index find karta hai.

// console.log([10, 20, 30].indexOf(20)); // 1

// 🔴 9. includes()

// Array me element hai ya nahi → true/false

// console.log([10, 20, 30].includes(20)); // true

// 🔴 10. join()

// Array ko string me convert karta hai.

// let a = ["Anil", "Kumar"];
// console.log(a.join(" ")); // "Anil Kumar"

// 🔴 11. reverse()

// Array ko ulta kar deta hai.

// let a = [1, 2, 3];
// a.reverse();
// console.log(a); // [3, 2, 1]

// 🔴 12. sort()

// Array ko sort karta hai.

// let a = [30, 10, 20];
// a.sort();
// console.log(a); // [10,20,30]

// 📝 Numbers ke liye custom sort use hota hai:

//  a.sort((a, b) => a - b);

// 🔴 13. map()

// Har element ko modify karke new array deta hai.

// let arr = [1, 2, 3];
// let result = arr.map(x => x * 2);
// console.log(result); // [2,4,6]

// 🔴 14. filter()

// Condition ke hisab se elements deta hai.

// let arr = [10, 20, 30, 40];
// let result = arr.filter(x => x > 20);
// console.log(result); // [30, 40]

// 🔴 15. reduce()

// Complete array ko ek single value me convert karta hai.

// let arr = [1, 2, 3];
// let sum = arr.reduce((a, b) => a + b, 0);
// console.log(sum); // 6

// 🔴 16. forEach()

// Loop jaisa — har element ko access karta hai.

// [10, 20, 30].forEach(x => console.log(x));

// 🔴 17. find()

// Pehla element jo condition satisfy kare.

// let a = [10, 20, 30];
// console.log(a.find(x => x > 15)); // 20

// 🔴 18. findIndex()

// Pehla index jo condition satisfy kare.

// console.log([10,20,30].findIndex(x => x > 15)); // 1

// 🔴 19. every()

// Check karta hai ki saare elements condition satisfy karte hain ya nahi.

// console.log([10, 20, 30].every(x => x > 5)); // true

// 🔴 20. some()

// Check karta hai kya ek bhi element condition satisfy karta hai?

// console.log([10, 2, 3].some(x => x > 5)); // true

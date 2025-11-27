// Promises — Kya hote hain?
// Promise ek object hota hai jo future me complete hoga.
// • Isme teen states hoti hain:

// pending

// fulfilled

// rejected

// const pro = new Promise((resolve, reject) => {
//   setInterval(() => {
//     console.log("hello i am promises ");
//   }, 2000);
// });

// pro
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// 2. Async/Await — Kya hota hai?

// Async/Await Promises ko use karne ka easier & cleaner syntax hai.
//  Ye Promises ko “synchronous style” me likhne deta hai.

//  Example:

// function getData() {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Data fetched"), 2000);
//   });
// }

// async function main() {
//   try {
//     let result = await getData();
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }

// *********************************************

// ============================================
// EXAMPLE 1: Basic Promise
// ============================================
console.log("=== Example 1: Basic Promise ===\n");

const myFirstPromise = new Promise((resolve, reject) => {
  let success = true;

  setTimeout(() => {
    if (success) {
      resolve("✓ Kaam ho gaya!");
    } else {
      reject("✗ Kaam fail ho gaya!");
    }
  }, 2000);
});

myFirstPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

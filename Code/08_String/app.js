// console.log("Hello js");

//### JavaScript String

// - What is a String ?

// you can write set of charcter single quote ' ' and double quotes "" and back tick ` `. it is a string.

// - Escape characters.
// - How to create a String ?
//   - String Literal

// let name = "anil Kumar";
// let email = "anil@gmail.com";
// let add = `${name} address : kotputli Jaipur`;

// console.log(name + "---" + email + "---" + add);

//   - String Object

// let student = new String("hello students i am you new teacher");

// console.log(student);

// - String Literal vs String Object ?

// - String length

// let hell = "hello i am java full stack developer";

// let names = "anil, amit, sonu, monu";

// console.log(hell.length); // total String length count space

// console.log(hell[0]); // you can assess single chartcher using index
// console.log(hell[1]);

// - String to Array

//let arr1 = hell.split(" ");

// let arr = hell.split(" ");

// console.log(arr);

// let arrnames = names.split(", ");
// console.log(arrnames);

// - String Template Literal

// let name = "anil kumar";

// let sub = ` hello mr ${name} i am javaScript`;

// console.log(sub);

//  JavaScript String Methods (Easy Explanation + Examples)
// 1. length

//String ki length (characters ki sankhya) batata hai.

let name = "Anil Kumar";
console.log(name.length); // 10

//2. toUpperCase()

//String ko capital letters me convert karta hai.

console.log("hello".toUpperCase()); // "HELLO"

// 3. toLowerCase()

// String ko small letters me convert karta hai.

console.log("HELLO".toLowerCase()); // "hello"

// 4. trim()

// String ke starting aur ending ke extra spaces hata deta hai.

let msg = "   Hello World   ";
console.log(msg.trim()); // "Hello World"

// 5. slice(start, end)

// String ka part nikalne ke liye.

let str = "JavaScript";
console.log(str.slice(4, 10)); // "Script"

// 6. substring(start, end)

// slice jaisa hi hai (negative values support nahi karta).

console.log("HelloWorld".substring(0, 5)); // "Hello"

// 7. replace(old, new)

// Sirf pehli occurrence replace karta hai.

let s = "I love JavaScript";
console.log(s.replace("JavaScript", "JS"));
// "I love JS"

// 8. replaceAll(old, new)

// String me jitne bhi matching words hon sabko replace karta hai.

let s2 = "hi hi hi";
console.log(s2.replaceAll("hi", "hello"));
// "hello hello hello"

// 9. includes()

// Check karta hai ki word string me hai ya nahi → true/false.

console.log("JavaScript".includes("Script")); // true

// 10. startsWith()

// String kis se start hota hai check karta hai.

console.log("Hello World".startsWith("Hello")); // true

// 11. endsWith()

// String kis pe end ho raha hai check karta hai.

console.log("hello.js".endsWith(".js")); // true

// 12. indexOf()

// String me word ka position (index) return karta hai.

console.log("JavaScript".indexOf("Script")); // 4

// 13. charAt(index)

// Ek character return karta hai.

console.log("Anil".charAt(2)); // "i"

// 14. split(separator)

// String ko array me convert karta hai.

let text = "apple,banana,grapes";
console.log(text.split(","));
// ["apple", "banana", "grapes"]

// 15. concat()

// Strings ko jodta hai.

console.log("Hello".concat(" ", "Anil"));
// "Hello Anil"

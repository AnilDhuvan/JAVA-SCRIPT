// ============================================
// PROMISES AUR ASYNC/AWAIT - Simple Examples
// ============================================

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

// ============================================
// EXAMPLE 2: Real Example - Food Order
// ============================================
console.log("\n=== Example 2: Food Order System ===\n");

function checkInventory() {
  return new Promise((resolve, reject) => {
    console.log("1. Checking inventory...");
    setTimeout(() => {
      const available = true; // Change to false to see error
      if (available) {
        resolve("✓ Inventory available");
      } else {
        reject("✗ Item out of stock");
      }
    }, 1000);
  });
}

function createOrder() {
  return new Promise((resolve) => {
    console.log("2. Creating order...");
    setTimeout(() => {
      resolve("✓ Order created");
    }, 1000);
  });
}

function chargePayment() {
  return new Promise((resolve) => {
    console.log("3. Charging payment...");
    setTimeout(() => {
      resolve("✓ Payment done");
    }, 1000);
  });
}

function sendMessage() {
  return new Promise((resolve) => {
    console.log("4. Sending confirmation...");
    setTimeout(() => {
      resolve("✓ Message sent!");
    }, 1000);
  });
}

// Using .then() chain
checkInventory()
  .then((result) => {
    console.log(result);
    return createOrder();
  })
  .then((result) => {
    console.log(result);
    return chargePayment();
  })
  .then((result) => {
    console.log(result);
    return sendMessage();
  })
  .then((result) => {
    console.log(result);
    console.log("🎉 Order complete!");
  })
  .catch((error) => {
    console.log("Error:", error);
  });

// ============================================
// EXAMPLE 3: Async/Await - Same Food Order
// ============================================
console.log("\n=== Example 3: Same Order with Async/Await ===\n");

async function processOrder() {
  try {
    const step1 = await checkInventory();
    console.log(step1);

    const step2 = await createOrder();
    console.log(step2);

    const step3 = await chargePayment();
    console.log(step3);

    const step4 = await sendMessage();
    console.log(step4);

    console.log("🎉 Order complete with async/await!");
  } catch (error) {
    console.log("Error:", error);
  }
}

setTimeout(() => {
  processOrder();
}, 5000);

// ============================================
// EXAMPLE 4: Simple Data Fetching
// ============================================
console.log("\n=== Example 4: User Data Fetching ===\n");

function getUserData(userId) {
  return new Promise((resolve, reject) => {
    console.log(`Fetching user ${userId}...`);

    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: "Anil",
          email: "anil@example.com",
        });
      } else {
        reject("Invalid user ID");
      }
    }, 1500);
  });
}

// Method 1: Using .then()
getUserData(1)
  .then((user) => {
    console.log("User found:", user);
  })
  .catch((error) => {
    console.log("Error:", error);
  });

// Method 2: Using async/await
async function showUser() {
  try {
    const user = await getUserData(2);
    console.log("User with async/await:", user);
  } catch (error) {
    console.log("Error:", error);
  }
}

setTimeout(() => {
  showUser();
}, 2000);

// ============================================
// KEY POINTS FOR STUDENTS:
// ============================================
/*
1. PROMISE:
   - Promise ek object hai jo future me value return karega
   - Teen states: pending, fulfilled, rejected
   - .then() = jab successful ho
   - .catch() = jab error aaye

2. ASYNC/AWAIT:
   - Async function always promise return karta hai
   - Await sirf async function ke andar use hota hai
   - Code zyada readable aur clean lagta hai
   - Error handling ke liye try-catch use karte hain

3. DIFFERENCE:
   - Dono same kaam karte hain
   - Async/await zyada readable hai
   - .then() chaining zyada complex lag sakti hai
*/

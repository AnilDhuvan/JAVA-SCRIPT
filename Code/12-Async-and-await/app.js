// promise java Script me ak class h

function checkInventory() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Checking the inventory....");
      resolve();
    }, 3000);
  });
}

function createOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("create order in app...");
      resolve();
    }, 2000);
  });
}

function ChargePament() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Charging the payament....");
      resolve();
    }, 1000);
  });
}

function sendMessage() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("send message to verfy your order");
      resolve();
    }, 3000);
  });
}

async function main() {
  //   await checkInventory();
  //   await createOrder();
  //   await ChargePament();
  //   await sendMessage();

  // console.log("other request sending");

  //  sec time

  setTimeout(() => {
    console.log("other request sending");
  }, 4000);

  await checkInventory();
  await createOrder();
  await ChargePament();
  await sendMessage();
}

main();

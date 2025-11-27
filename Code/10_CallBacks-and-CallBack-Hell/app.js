// console.log("Hello word I am Js");

//  ecommers application

// function checkInventory(callback) {
//   setTimeout(() => {
//     console.log("Checking the inventory....");
//     callback();
//   }, 3000);
// }

// function createOrder(callback) {
//   setTimeout(() => {
//     console.log("create order in app...");
//     callback();
//   }, 2000);
// }

// function ChargePament(callback) {
//   setTimeout(() => {
//     console.log("Charging the payament....");
//     callback();
//   }, 1000);
// }

// function sendMessage(callback) {
//   setTimeout(() => {
//     console.log("send message to verfy your order");
//     callback();
//   }, 3000);
// }

// error handel

function checkInventory(callback) {
  setTimeout(() => {
    console.log("Checking the inventory....");
    callback();
  }, 3000);
}

function createOrder(callback) {
  setTimeout(() => {
    console.log("create order in app...");
    const error = new Error("order creation failed");
    callback(error);
  }, 2000);
}

function ChargePament(callback) {
  setTimeout(() => {
    console.log("Charging the payament....");
    let amount = 300;
    let error;
    callback(error, amount);
  }, 1000);
}

function sendMessage(callback) {
  setTimeout(() => {
    console.log("send message to verfy your order");
    callback();
  }, 3000);
}

function main() {
  // checkInventory();
  //   createOrder();
  //   ChargePament();
  //   sendMessage();

  // first time
  //   checkInventory(() => {
  //     console.log("inventory done!");
  //   });

  //   callback hell -> call back ke ander call back cll back ke andr call back
  // checkInventory(() => {
  //   createOrder(() => {
  //     ChargePament(() => {
  //       sendMessage(() => {
  //         console.log("All done");
  //       });
  //     });
  //   });
  // });

  //   callback hell -> how to handel errors and exception
  checkInventory(() => {
    createOrder((error) => {
      // if (error) {
      //   console.log(error);
      // }
      ChargePament((error, amount) => {
        if (error) {
          console.log(error);
          return;
        }
        console.log("charge ammount :" + amount);
        sendMessage(() => {
          console.log("All done");
        });
      });
    });
  });

  console.log("other request sending");
}

main();

//  call back hell solucation

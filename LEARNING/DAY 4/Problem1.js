import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function prompt(question) {
  const rl = readline.createInterface({ input, output });
  const response = await rl.question(question);
  rl.close();
  return response;
}


const cart=[];
// const userName = await prompt("Enter your name of the Consumer : ");
while (true) {

    const productName = await prompt("Enter Product Name: ");
    if (productName.trim() === "") {
        break;
    }

    if (!isNaN(productName)) {
    console.log("Enter only letters.");
    continue;
    }
    const quantityInput = await prompt("Enter Quantity: ");
    if (quantityInput.trim() === "") {
        break;
    }
    if (isNaN(quantityInput)) {
    console.log("Enter only numbers.");
    continue;
    }
    const quantity =Number(quantityInput);

    cart.push({
        // userName:userName,
        productName:productName,
        quantity:quantity
    });
}

let count =0;

for (let i=0; i<cart.length;i++){
    // console.log(cart[i]);
    let quantity= cart[i].quantity;
    // console.log(quantity);
    count+=quantity;
}

console.log("Total Product In Cart : :",cart);
console.log("Total Number Of Product In Cart:", count);
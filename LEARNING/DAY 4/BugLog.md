# Shopping Cart CLI — Bugs & Fixes

A simple Node.js command-line shopping cart script using `readline/promises`. This README documents the bugs found during development and how each was fixed.

## Final Working Code

```javascript
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function prompt(question) {
  const rl = readline.createInterface({ input, output });
  const response = await rl.question(question);
  rl.close();
  return response;
}

const cart = [];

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
    const quantity = Number(quantityInput);

    cart.push({
        productName: productName,
        quantity: quantity
    });
}

let count = 0;
for (let i = 0; i < cart.length; i++) {
    let quantity = cart[i].quantity;
    count += quantity;
}

console.log("Total Product In Cart:", cart);
console.log("Total Number Of Product In Cart:", count);
```

## Bugs Found & Fixed

### 1. Empty quantity silently treated as `0`
**Problem:** `Number("")` evaluates to `0`, not `NaN`. So pressing Enter at the quantity prompt slipped past the `isNaN` check and added a `0`-quantity item silently.

**Before:**
```javascript
const quantity = Number(await prompt("Enter Quantity: "));
if (isNaN(quantity)) {
    console.log("Enter only numbers.");
    continue;
}
```

**After:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
if (quantityInput.trim() === "") {
    break;
}
if (isNaN(quantityInput)) {
    console.log("Enter only numbers.");
    continue;
}
const quantity = Number(quantityInput);
```

### 2. No output after processing the cart
**Problem:** The script computed the total quantity (`count`) but never printed the cart or total — the program ran and finished with no visible result.

**Before:**
```javascript
let count = 0;
for (let i = 0; i < cart.length; i++) {
    count += cart[i].quantity;
}
// script ends here — nothing printed
```

**After:**
```javascript
let count = 0;
for (let i = 0; i < cart.length; i++) {
    count += cart[i].quantity;
}
console.log("Total Product In Cart:", cart);
console.log("Total Number Of Product In Cart:", count);
```

### 3. Called `.trim()` on a Number
**Problem:** Converted to `Number` first, then tried to call `.trim()` on it — `.trim()` only exists on strings.

**Before:**
```javascript
const quantity = Number(await prompt("Enter Quantity: "));
if (quantity.trim() == "") {   // TypeError: quantity.trim is not a function
    break;
}
```

**After:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
if (quantityInput.trim() === "") {  // check the raw string, before converting
    break;
}
const quantity = Number(quantityInput);
```

### 4. Quantity stored as a string, not a number
**Problem:** Skipping the `Number(...)` conversion meant `quantity` in the cart was a string (`"5"`). Later, `count += quantity` did **string concatenation** instead of arithmetic addition (e.g. `"0523"` instead of `10`).

**Before:**
```javascript
const quantity = await prompt("Enter Quantity: "); // stays a string
cart.push({ productName, quantity });
...
count += quantity; // "0" + "5" + "2" + "3" -> "0523"
```

**After:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
const quantity = Number(quantityInput); // converted to a real number
cart.push({ productName, quantity });
...
count += quantity; // 0 + 5 + 2 + 3 -> 10
```

### 5. Duplicate `const quantity` declaration
**Problem:** `const`/`let` don't allow redeclaring the same identifier in the same scope.

**Before:**
```javascript
const quantity = await prompt("Enter Quantity: ");
...
const quantity = Number(quantity); // SyntaxError: Identifier 'quantity' has already been declared
```

**After:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
...
const quantity = Number(quantityInput); // distinct names, no collision
```

### 6. Validating a variable before it exists (Temporal Dead Zone)
**Problem:** Referenced `quantity` in a check *before* the line that declares it — `const`/`let` bindings are unusable until their declaration executes.

**Before:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
if (isNaN(quantity)) {   // ReferenceError: Cannot access 'quantity' before initialization
    console.log("Enter only numbers.");
    continue;
}
const quantity = Number(quantityInput);
```

**After:**
```javascript
const quantityInput = await prompt("Enter Quantity: ");
if (isNaN(quantityInput)) {   // validate the string that already exists
    console.log("Enter only numbers.");
    continue;
}
const quantity = Number(quantityInput);
```

## Key Takeaways

- Always validate **raw string input** before converting it to a number — `Number("")` is `0`, not `NaN`.
- Don't reuse the same variable name with `const`/`let` in the same scope.
- `const`/`let` bindings exist in the **temporal dead zone** until their declaration line runs — referencing them earlier throws a `ReferenceError`.
- Convert types (`String` → `Number`) only *after* validating the raw input, and store the converted type in your data structures to avoid accidental string concatenation later (`"1" + "2" = "12"`, not `3`).

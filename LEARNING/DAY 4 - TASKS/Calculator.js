function value(a, b, operator) {
    const num1 = Number(a);
    const num2 = Number(b);

    if (isNaN(num1) & isNaN(num2)) {
        return "Enter Number Only...";
    }

    let result;
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                return "Cannot divide by zero";
            }
            result = num1 / num2;
            break;
        default:
            return "Invalid Operator";
    }

    return `Result ${num1} ${operator} ${num2} : ${result}`;
}

console.log(value(12, 7, "+"));
console.log(value(12, 7, "-"));
console.log(value(12, 7, "*"));
console.log(value(12, 7, "/"));
console.log(value(12, 0, "/"));
console.log(value(12, 7, "."));
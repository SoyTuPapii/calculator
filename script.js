
/* ===============
Math Operators
================== */

function add(a, b) {
return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

//Parts of operation
let firstNum = "";
let operator = "";
let secondNum = "";

function operate(opperation, a, b) {
    switch (opperation) {
        case "+":
            return add(a,b);
        case "-":
            return subtract(a,b);
        case "x":
        case "*":
            return multiply(a,b);
        case "÷":
        case "/":
            return divide(a,b);
        default:
            return ""
    }
}
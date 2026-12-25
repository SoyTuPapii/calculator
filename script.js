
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

function operate(operation, a, b) {
    switch (operation) {
        case "+":
            return add(a,b);
        case "-":
            return subtract(a,b);
        case "*":
            return multiply(a,b);
        case "/":
            return divide(a,b);
        default:
            return ""
    }
}

// Button opertaions

const screen = document.querySelector(`#screen`);
const cancel = document.querySelector(`#cancel`);
const remove = document.querySelector(`#delete`);
const decimal = document.querySelector(`#decimal`);
const equals = document.querySelector(`#equal`);
const numbers = document.querySelectorAll(`.numbers`)

numbers.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {
        const html = event.currentTarget.innerHTML;
        console.log(html)
    });
})
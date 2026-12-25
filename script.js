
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
const numbers = document.querySelectorAll(`.numbers`)
const equals = document.querySelector(`#equal`);
const allButtons = document.querySelectorAll(`button`);

cancel.addEventListener(`click`, (event) => {
    clearScreen();
});

remove.addEventListener(`click`, (event) => {
    if(screen.textContent.length > 0){
        screen.textContent = screen.textContent.slice(0, -1);
        console.log("ClearScreen")
    }
});

numbers.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {
        const html = event.currentTarget.innerHTML;
        screen.textContent = screen.textContent + btn.textContent;
        console.log(html)
    });
})

equals.addEventListener(`click`, (event) => {
    performOperation();
});
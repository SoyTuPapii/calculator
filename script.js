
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
let shouldResetScreen = false;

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
const allOperands = document.querySelectorAll(`.operand`);
const allButtons = document.querySelectorAll(`button`);

cancel.addEventListener(`click`, (event) => {
    clearScreen();
});

remove.addEventListener(`click`, (event) => {
    if(screen.textContent.length > 0){
        screen.textContent = screen.textContent.slice(0, -1);
        console.log("delete");
    }
});

decimal.addEventListener(`click`, (event) => {
    console.log(decimal.textContent);
    if (shouldResetScreen) {
        screen.textContent = "";
        shouldResetScreen = false;
    }
    if(screen.textContent.includes(".")) return;
    if(screen.textContent === "")
        screen.textContent = "0.";
    else screen.textContent += ".";
});

equals.addEventListener(`click`, (event) => {
    performOperation();

});

numbers.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {
        console.log(btn.textContent);
        if (shouldResetScreen) {
            screen.textContent = "";
            shouldResetScreen = false;
        }
        screen.textContent = screen.textContent + btn.textContent;
    });
})

allOperands.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {

        if (firstNum && operator && !shouldResetScreen) {
            performOperation();
        }
        firstNum = screen.textContent;
        operator = btn.textContent;
        shouldResetScreen = true;
    });
})

function clearScreen() {
    firstNum = "";
    operator = "";
    secondNum = "";
    screen.textContent = "";
}

function performOperation() {

}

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
            return Math.round(add(a,b) * 1000) / 1000;
        case "-":
            return Math.round(subtract(a,b) * 1000) / 1000;
        case "*":
            return Math.round(multiply(a,b) * 1000) / 1000;
        case "/":
            if(b===0) return "ERROR";
            return Math.round(divide(a,b) * 1000) / 1000;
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
    if(screen.textContent.length > 1 && screen.textContent != "ERROR"){
        screen.textContent = screen.textContent.slice(0, -1);
        console.log("delete");
    }
    else if(screen.textContent.length === 1) 
        screen.textContent = "0";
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
    if(screen.textContent === "") return;
    screen.textContent = performOperation();
});

numbers.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {
        console.log(btn.textContent);
        if(screen.textContent === "ERROR") clearScreen();
        else if (shouldResetScreen) {
            screen.textContent = "0";
            shouldResetScreen = false;
        }
        if(screen.textContent === "0" && btn.textContent === "0") return;
        if(screen.textContent === "0") screen.textContent = btn.textContent;
        else screen.textContent = screen.textContent + btn.textContent;
    });
})

allOperands.forEach((btn) => {
    btn.addEventListener(`click`, (event) => {
        if(screen.textContent === "" || screen.textContent === "ERROR") return;
        if (firstNum && operator && !shouldResetScreen) {
            screen.textContent = performOperation();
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
    screen.textContent = "0";
}

function performOperation() {
    if(firstNum === "" || operator === "") {
        return screen.textContent;
    }
    secondNum = screen.textContent;
    console.log("calling operate..");
    console.log(`${firstNum} ${operator} ${secondNum}`);
    const result = operate(operator, Number(firstNum), Number(secondNum));
    clearScreen();
    return result;
}
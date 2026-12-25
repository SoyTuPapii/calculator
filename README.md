# JavaScript Calculator

A lightweight, browser-based calculator built with vanilla JavaScript, HTML, and CSS. It handles basic arithmetic operations, chained calculations, decimal inputs, and common edge cases like division by zero.

## Features

* **Basic Arithmetic:** Supports addition (`+`), subtraction (`-`), multiplication (`*`), and division (`/`).
* **Chained Operations:** Automatically evaluates intermediate results when chaining multiple operators together (e.g., `12 + 7 - 5 = 14`).
* **Floating-Point Rounding:** Rounds calculation outputs to three decimal places to prevent JavaScript floating-point display bugs (such as `0.1 + 0.2 = 0.30000000000000004`).
* **Input Controls:**
  * **Clear (`#cancel`):** Resets the screen and clears all stored operands and operators.
  * **Backspace (`#delete`):** Removes the last entered character from the display.
  * **Decimal (`#decimal`):** Prevents multiple decimal points in a single number and automatically prepends `0` if started on an empty screen.
* **Error Handling:** Displays `"ERROR"` when attempting to divide by zero and safely resets the state on the next input.

## Project Structure

To connect the JavaScript file to your interface, ensure your HTML includes the following element IDs and classes:

| Selector | Element Type | Purpose |
| :--- | :--- | :--- |
| `#screen` | Display container | Displays current user input and calculation results |
| `#cancel` | Button | Clears the entire calculation state |
| `#delete` | Button | Deletes the last digit on the screen |
| `#decimal` | Button | Appends a decimal point (`.`) |
| `#equal` | Button | Evaluates the current expression |
| `.numbers` | Buttons (`0`–`9`) | Inputs numeric digits |
| `.operand` | Buttons (`+`, `-`, `*`, `/`) | Sets the active math operator |

## Getting Started

1. Clone or download the repository to your local machine.
2. Make sure your `index.html` links to the stylesheet and script file (using `defer` or placing the `<script>` tag at the bottom of `<body>`).
3. Open `index.html` directly in any modern web browser—no build tools or dependencies required.

## Future Improvements

* Add physical keyboard support (`keydown` event listeners for numbers, operators, `Enter`, `Backspace`, and `Escape`).
* Include a positive/negative toggle (`+/-`) and percentage (`%`) button.
* Add a secondary display line to show the active expression history.

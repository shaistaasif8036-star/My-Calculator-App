// =====================================
// MODERN PURPLE & GREEN CALCULATOR
// JAVASCRIPT FUNCTIONALITY
// =====================================

const display = document.getElementById("display");

// Add number to display
function appendNumber(number) {

    if (display.value === "Error") {
        display.value = "";
    }

    if (number === "." && display.value.split(/[+\-*/]/).pop().includes(".")) {
        return;
    }

    display.value += number;
}

// Add mathematical operator
function appendOperator(operator) {

    const lastChar = display.value.slice(-1);

    if (display.value === "" || display.value === "Error") {
        if (operator === "-") {
            display.value = "-";
        }
        return;
    }

    if ("+-*/".includes(lastChar)) {
        display.value = display.value.slice(0, -1);
    }

    display.value += operator;
}

// Clear all numbers
function clearDisplay() {
    display.value = "";
}

// Delete last number
function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {

    const expression = display.value;

    if (!expression || expression === "Error") {
        return;
    }

    try {

        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        if (!/[0-9]$/.test(expression)) {
            throw new Error("Incomplete");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Math Error");
        }

        display.value = Number(
            parseFloat(result.toPrecision(12))
        ).toString();

    } catch (error) {

        display.value = "Error";

    }
}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    if (/^[0-9.]$/.test(event.key)) {
        appendNumber(event.key);
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        appendOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});
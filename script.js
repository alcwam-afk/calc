let current = "0";
let previous = null;
let operation = null;
let reset = false;

const result = document.getElementById("result");
const history = document.getElementById("history");

function update() {
    result.textContent = current;
}

function number(num) {
    if (reset) {
        current = num;
        reset = false;
    } else {
        current = current === "0" ? num : current + num;
    }

    update();
}

function decimal() {
    if (reset) {
        current = "0";
        reset = false;
    }

    if (!current.includes(".")) {
        current += ".";
    }

    update();
}

function clearAll() {
    current = "0";
    previous = null;
    operation = null;
    history.textContent = "";
    update();
}

function operator(op) {
    if (operation && !reset) {
        calculate();
    }

    previous = Number(current);
    operation = op;
    reset = true;

    history.textContent = current + " " + op;
}

function calculate() {
    if (previous === null || !operation) return;

    let a = previous;
    let b = Number(current);
    let answer;

    switch (operation) {
        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":
            answer = b === 0 ? "Error" : a / b;
            break;
    }

    history.textContent = a + " " + operation + " " + b + " =";

    current = answer === "Error"
        ? "Error"
        : String(Number(answer.toPrecision(12)));

    previous = null;
    operation = null;
    reset = true;

    update();
}

function toggleSign() {
    if (current !== "0" && current !== "Error") {
        current = String(-Number(current));
        update();
    }
}

function percent() {
    current = String(Number(current) / 100);
    update();
}
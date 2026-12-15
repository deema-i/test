const display = document.querySelector("#display");
let current = "0";
let previous = null;
let operator = null;
let shouldResetDisplay = false;

function render() {
  display.textContent = current;
}

function enterNumber(number) {
  if (current === "Error" || shouldResetDisplay) {
    current = number;
    shouldResetDisplay = false;
  } else {
    current = current === "0" ? number : current + number;
  }
  render();
}

function chooseOperator(nextOperator) {
  if (current === "Error") return;
  if (operator && !shouldResetDisplay) calculate();
  previous = Number(current);
  operator = nextOperator;
  shouldResetDisplay = true;
}

function calculate() {
  if (operator === null || previous === null || current === "Error") return;
  const a = previous;
  const b = Number(current);
  let result;

  switch (operator) {
    case "+": result = a + b; break;
    case "−": result = a - b; break;
    case "×": result = a * b; break;
    case "÷":
      if (b === 0) {
        current = "Error";
        previous = null;
        operator = null;
        shouldResetDisplay = true;
        render();
        return;
      }
      result = a / b;
      break;
    default: return;
  }

  current = String(Number(result.toPrecision(12)));
  previous = null;
  operator = null;
  shouldResetDisplay = true;
  render();
}

function clearCalculator() {
  current = "0";
  previous = null;
  operator = null;
  shouldResetDisplay = false;
  render();
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) enterNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);

  switch (button.dataset.action) {
    case "clear": clearCalculator(); break;
    case "delete":
      if (current !== "Error" && !shouldResetDisplay) {
        current = current.length > 1 ? current.slice(0, -1) : "0";
        if (current === "-") current = "0";
        render();
      }
      break;
    case "decimal":
      if (current === "Error" || shouldResetDisplay) {
        current = "0.";
        shouldResetDisplay = false;
      } else if (!current.includes(".")) {
        current += ".";
      }
      render();
      break;
    case "equals": calculate(); break;
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) enterNumber(event.key);
  else if (event.key === ".") document.querySelector('[data-action="decimal"]').click();
  else if (event.key === "Enter" || event.key === "=") calculate();
  else if (event.key === "Escape") clearCalculator();
  else if (event.key === "Backspace") document.querySelector('[data-action="delete"]').click();
  else if (["+", "-", "*", "/"].includes(event.key)) {
    const map = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    chooseOperator(map[event.key]);
  }
});

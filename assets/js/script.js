const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '';
let result = '0';
let justEvaluated = false;

function updateDisplay() {
  expressionEl.textContent = expression;
  resultEl.textContent = result;
  if (result.length > 12) {
    resultEl.style.fontSize = '1.8rem';
  } else {
    resultEl.style.fontSize = '';
  }
}

function appendValue(value) {
  if (justEvaluated) {
    if ('+-*/%'.includes(value)) {
      expression = result + ' ' + value;
    } else {
      expression = value;
      result = '0';
    }
    justEvaluated = false;
  } else {
    expression += value;
  }
  updateDisplay();
}

function calculateResult() {
  try {
    const sanitized = expression
      .replace(/×/g, '*')
      .replace(/−/g, '-')
      .replace(/÷/g, '/');
    const evalResult = Function('"use strict"; return (' + sanitized + ')')();
    result = Number.isFinite(evalResult) ? String(evalResult) : 'Error';
    expression = expression + ' =';
    justEvaluated = true;
  } catch {
    result = 'Error';
    justEvaluated = true;
  }
  updateDisplay();
}

function clearAll() {
  expression = '';
  result = '0';
  justEvaluated = false;
  updateDisplay();
}

function backspace() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  if (!expression) {
    result = '0';
  }
  updateDisplay();
}

function handleOperator(op) {
  if (justEvaluated) {
    expression = result + ' ' + op;
    justEvaluated = false;
  } else {
    expression += ' ' + op + ' ';
  }
  updateDisplay();
}

function handleButtonClick(btn) {
  if (btn.dataset.action === 'clear') {
    clearAll();
    return;
  }

  if (btn.dataset.action === 'calculate') {
    if (expression && !expression.endsWith('=')) {
      calculateResult();
    }
    return;
  }

  const value = btn.dataset.value;

  if (btn.classList.contains('btn-number') || btn.classList.contains('btn-action')) {
    appendValue(value);
  } else if (btn.classList.contains('btn-operator')) {
    if (value === '(' || value === ')') {
      appendValue(value);
    } else {
      handleOperator(value === '×' ? '*' : value === '−' ? '-' : value === '÷' ? '/' : value);
    }
  }
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => handleButtonClick(btn));
});

document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (key >= '0' && key <= '9') {
    appendValue(key);
    e.preventDefault();
  } else if (key === '.') {
    appendValue('.');
    e.preventDefault();
  } else if (key === '+') {
    handleOperator('+');
    e.preventDefault();
  } else if (key === '-') {
    handleOperator('-');
    e.preventDefault();
  } else if (key === '*') {
    handleOperator('*');
    e.preventDefault();
  } else if (key === '/') {
    handleOperator('/');
    e.preventDefault();
  } else if (key === '%') {
    appendValue('%');
    e.preventDefault();
  } else if (key === '(' || key === ')') {
    appendValue(key);
    e.preventDefault();
  } else if (key === 'Enter' || key === '=') {
    if (expression && !expression.endsWith('=')) {
      calculateResult();
    }
    e.preventDefault();
  } else if (key === 'Escape' || key === 'c' || key === 'C') {
    clearAll();
    e.preventDefault();
  } else if (key === 'Backspace') {
    backspace();
    e.preventDefault();
  }
});

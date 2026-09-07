// Simple calculator behavior
document.addEventListener('DOMContentLoaded', () => {
  const display = document.querySelector('.display');
  const keys = document.querySelector('.keys');

  // Append value to display (with basic replacement rules)
  function appendValue(val) {
    if (display.value === '0' && val !== '.' && !/[\+\-\×\÷\*\/\)]/.test(val)) {
      display.value = val;
    } else {
      display.value += val;
    }
  }

  function clearAll() {
    display.value = '0';
  }

  function backspace() {
    if (display.value.length <= 1) {
      display.value = '0';
    } else {
      display.value = display.value.slice(0, -1);
    }
  }

  function safeEvaluate(expr) {
    // Replace visual operators with JS operators
    const jsExpr = expr.replace(/×/g, '*').replace(/÷/g, '/');
    // Allow only numbers, operators, parentheses, decimal point and spaces
    if (!/^[0-9+\-*/().\s]+$/.test(jsExpr)) throw new Error('Invalid characters');
    // Evaluate using Function (safer than eval for this small controlled case)
    // Still wrapped in try/catch
    /* eslint no-new-func: "off" */
    return Function('"use strict"; return (' + jsExpr + ')')();
  }

  function calculate() {
    try {
      const result = safeEvaluate(display.value);
      display.value = String(result);
    } catch {
      display.value = 'Error';
      setTimeout(() => { display.value = '0'; }, 1200);
    }
  }

  keys.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const val = btn.dataset.value;
    const action = btn.dataset.action;

    if (action === 'clear') {
      clearAll();
      return;
    }
    if (action === 'back') {
      backspace();
      return;
    }
    if (action === 'equals') {
      calculate();
      return;
    }
    if (typeof val !== 'undefined') {
      appendValue(val);
    }
  });

  // Keyboard support
  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if ((/^[0-9]$/).test(key)) {
      appendValue(key);
      e.preventDefault();
      return;
    }
    if (key === '.') { appendValue('.'); e.preventDefault(); return; }
    if (key === '+' || key === '-' || key === '*' || key === '/') {
      // show × and ÷ visually for clicks but allow keyboard operators
      const map = { '*': '×', '/': '÷' };
      appendValue(map[key] || key);
      e.preventDefault();
      return;
    }
    if (key === 'Enter' || key === '=') { calculate(); e.preventDefault(); return; }
    if (key === 'Backspace') { backspace(); e.preventDefault(); return; }
    if (key === 'Escape') { clearAll(); e.preventDefault(); return; }
    if (key === '(' || key === ')') { appendValue(key); e.preventDefault(); return; }
  });
});
let calculation = '';
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');
let shouldClear = false;
buttons.forEach((button) => {
  const value = button.innerText;
  button.addEventListener('click', () => {
    if (value === 'C') {
      display.value = '';
      calculation = '';

    }
    else if (value === '=') {
     
     
      try {
        calculation = eval(calculation).toString();
        display.value = calculation;
        shouldClear = true;
      } catch {
        display.value = 'Error';
        calculation = '';
      }
     
    }
    else {
      if (shouldClear) {
        calculation = '';
        shouldClear = false;
      }
      calculation += value;
      display.value = calculation;
    };
 
  });
})

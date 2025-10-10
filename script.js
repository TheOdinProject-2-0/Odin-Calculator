document.addEventListener('DOMContentLoaded', () => {
    const display = document.querySelector('.display');
    let options = [];
    let curOperator = '';
    let currentInput = '';
    let curResult;

    document.querySelectorAll('.option').forEach((option) => {
        option.addEventListener('click', () => {
            handleOption(option.textContent);
        });
    });

    document.querySelectorAll('.operator').forEach((operator) => {
        operator.addEventListener('click', () => {
           handleOperation(operator.textContent); 
        });
    });

    document.querySelector('.clear').addEventListener('click', () => {
        display.innerHTML = '';
        options.length = 0;
        currentInput = '';
        curOperator = '';
        curResult = undefined;
    });

    document.querySelector('.backword').addEventListener('click', () => {
        let lastDisplayChar = display.textContent.at(-1);

        if (!lastDisplayChar) return;

        display.textContent = lastDisplayChar === ' ' 
            ? display.textContent.slice(0, -2) 
            : display.textContent.slice(0, -1);

        if (currentInput.length) {
            //Here is the tricky part!
            currentInput = currentInput.trimEnd().slice(0, -1);
        } else if (curOperator) {
            display.textContent = display.textContent.replace(/\s+$/, '');
            curOperator = '';
        } else if (curResult !== undefined){
            display.textContent = display.textContent.replace(/\s+$/, '');
            curResult = undefined;
        }
    });

    document.querySelector('.finalizer').addEventListener('click', () => {
        handleFinalization();
    })

    document.addEventListener('keypress', (e) => {
        if (isNumberKey(e, currentInput)){
            handleOption(e.key);
            return;
        };

        const operator = isOperationKey(e);
        if (operator) handleOperation(operator);
    });

    document.addEventListener('keydown', (e) => {
        if (isFinalizerKey(e)) {
            handleFinalization();
        }
    })

    function calculate(options, operator) {
        let result;
        const firstNumber = options[0];
        const secondNumber = options[1];

        switch (operator) {
            case '+':
                result = firstNumber + secondNumber;
                break;
            case '-':
                result = firstNumber - secondNumber;
                break;
            case '×':
                result = firstNumber * secondNumber;
                break;
            case '÷':
                result = firstNumber / secondNumber;
                break;
            default:
                result = 0;
                break;
        };

        curResult = Number(result);
        return result;
    }

    function handleOption(option) {
        display.innerHTML += option;
        currentInput += option;
    }

    function handleOperation(operator) {
        if (currentInput !== '') {
            options.push(Number(currentInput));
            currentInput = '';
        }

        if (/[+\-×÷]/.test(display.textContent)) {
            const result = calculate(options, curOperator);
            display.innerHTML = `${result}`;
            options.length = 0;
            options.push(result);
        }

        curOperator = operator;
        display.innerHTML += ` ${operator} `;
    }

    function handleFinalization() {
        if (currentInput !== '') {
            options.push(Number(currentInput));
            currentInput = '';
        }

        const result = calculate(options, curOperator);
        display.innerHTML = `${result} `;
        options.length = 0;
        options.push(result);
    }

    function isNumberKey(evt, currentInput = '') {
        const k = evt.key;
        if (/^[0-9]$/.test(k)) return true;
        if (k === '.' && !currentInput.includes('.')) return true;
        return false;
    }

    function isOperationKey(evt) {
        const k = evt.key;
        const map = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷',
            'x': '×',
            'X': '×'
        };
        return map[k] || false;
    }

    function isFinalizerKey(evt) {
        const key = evt.key;
        return key === '=' || key === 'Enter';
    }
});
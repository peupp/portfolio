display = document.getElementById("display");

let numeros = ""; 
function pressed(n) {
    numeros += n;
    display.textContent = numeros;
    ledEffect(n);
    pressed.blur();
}

 function ledEffect(n) {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        if (button.textContent === n) {
            button.classList.add('led');
            setTimeout(() => {
                button.classList.remove('led');
            }, 200);
        }
    });
}
function calculate() {
    var result = eval(numeros);
    display.textContent = result;
}
function backspace() {
    numeros = numeros.slice(0, -1);
    display.textContent = numeros;
}
function clearAll() {
    numeros = numeros.slice(0, -numeros.length);
    display.textContent = numeros;
}
document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (!isNaN(key) || ['+', '-', '*', '/','.'].includes(key)) {
        pressed(key);
    } else if (key == 'Enter') {
        calculate();

    } else if (key =='Backspace') {
        backspace();
    } else if (key.toLowerCase() === 'c') {
        clearAll();
    }
});
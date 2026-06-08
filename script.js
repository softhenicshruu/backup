function appendValue(value) {
    document.calcForm.screen.value += value;
}

function clearDisplay() {
    document.calcForm.screen.value = '';
}

function deleteLastChar() {
    document.calcForm.screen.value = document.calcForm.screen.value.slice(0, -1);
}

function calculateResult() {
    try {
        document.calcForm.screen.value = eval(document.calcForm.screen.value);
    } catch (e) {
        document.calcForm.screen.value = 'Error';
    }
}
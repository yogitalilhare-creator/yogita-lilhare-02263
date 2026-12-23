
function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    return [a, b];
}

function addition(a, b) {
    return a + b;
}

function subtraction(a, b) {
    return a - b;
}

function multiplication(a, b) {
    return a * b;
}

function division(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

function showResult(value) {
    document.getElementById("result").innerHTML =
        "Result: " + value;
}

document.getElementById("add").addEventListener("click", function() {
    let [a, b] = getNumbers();
    showResult(addition(a, b));
});

document.getElementById("sub").addEventListener("click", function() {
    let [a, b] = getNumbers();
    showResult(subtraction(a, b));
});

document.getElementById("mul").addEventListener("click", function() {
    let [a, b] = getNumbers();
    showResult(multiplication(a, b));
});

document.getElementById("div").addEventListener("click", function() {
    let [a, b] = getNumbers();
    showResult(division(a, b));
});

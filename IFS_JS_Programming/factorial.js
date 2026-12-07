
function findFactorial() {
    let input = document.getElementById("factorialNum").value;
    let num = Number(input);
    let fact = 1;

    for (let i = num; i > 0; i--) {
        fact = fact * i;
    }

    document.getElementById("factorialResult").textContent = "Factorial: " + fact;
}

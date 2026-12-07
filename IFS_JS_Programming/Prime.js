
function checkPrime() {
    let input = document.getElementById("primeNum").value;
    let num = Number(input);
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        document.getElementById("primeResult").textContent = "Prime Number";
    }
    else {
        document.getElementById("primeResult").textContent = "Not a Prime Number";
    }
}

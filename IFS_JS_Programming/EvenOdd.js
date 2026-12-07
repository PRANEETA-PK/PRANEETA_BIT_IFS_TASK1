function checkEvenOdd() {
    let num = Number(document.getElementById("num").value);
    if (num % 2 === 0) {
        document.getElementById("result").textContent = "Number is Even";
    }
    else {
        document.getElementById("result").textContent = "Number is Odd";
    }
}
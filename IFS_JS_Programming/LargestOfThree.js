
function findLargest() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;
    let c = document.getElementById("num3").value;

    if (a === "" || b === "" || c === "") {
        document.getElementById("largestResult").textContent = "Please enter all three numbers";
        return;
    }
    a = Number(a);
    b = Number(b);
    c = Number(c);
    if (a >= b && a >= c) {
        document.getElementById("largestResult").textContent = "Largest number is " + a;
    }
    else if (b >= a && b >= c) {
        document.getElementById("largestResult").textContent = "Largest number is " + b;
    }
    else {
        document.getElementById("largestResult").textContent = "Largest number is " + c;
    }
}

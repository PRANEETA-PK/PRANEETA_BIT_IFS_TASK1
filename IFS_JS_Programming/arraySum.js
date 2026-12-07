
function calculateSum() {
    let input = document.getElementById("sumArray").value;
    let arr = input.split(",").map(Number);
    if (arr.some(num => !Number.isFinite(num)) || input.split(",").some(item => item.trim() === "")) {
        document.getElementById("sumResult").textContent = "Please enter valid numbers separated by commas";
        return;
    }
    let sum = arr.reduce((total, num) => total + num, 0);
    document.getElementById("sumResult").textContent = "Sum: " + sum;
}


function generateFibonacci() {
    let input = document.getElementById("fibNum").value;
    let n = Number(input);
    let first = 0;
    let second = 1;
    let series = [];
    for (let i = 0; i < n; i++) {
        series.push(first);

        let next = first + second;
        first = second;
        second = next;
    }

    document.getElementById("fibonacciResult").textContent = series.join(", ");
}

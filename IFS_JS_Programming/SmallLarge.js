
function findMinMax() {
    let input = document.getElementById("arrayNum").value;
    let arr = input.split(",").map(Number);
    let largest = arr[0];
    let smallest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    document.getElementById("minMaxResult").textContent =
        "Largest: " + largest + "  Smallest: " + smallest;
}

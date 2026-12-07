
function removeDuplicates() {
    let input = document.getElementById("duplicateArray").value;
    let arr = input.split(",").map(Number);

    if (arr.some(num => !Number.isFinite(num)) || input.split(",").some(item => item.trim() === "")) {
        document.getElementById("duplicateResult").textContent = "Please enter valid numbers separated by commas";
        return;
    }

    let uniqueArray = [...new Set(arr)];

    document.getElementById("duplicateResult").textContent =
        "Array after removing duplicates: " + uniqueArray.join(", ");
}

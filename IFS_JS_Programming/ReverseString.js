
function reverseString() {
    let str = document.getElementById("str").value;
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    document.getElementById("reverseResult").textContent = "Reversed String: " + reversed;
}

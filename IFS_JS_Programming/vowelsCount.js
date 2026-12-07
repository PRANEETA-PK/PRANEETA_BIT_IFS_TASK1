
function countVowels() {
    let str = document.getElementById("vowelString").value;
    let count = 0;
    let vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    document.getElementById("vowelResult").textContent = "Number of vowels: " + count;
}

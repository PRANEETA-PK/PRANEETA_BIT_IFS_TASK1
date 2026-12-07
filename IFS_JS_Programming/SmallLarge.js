const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter array elements: ", function(input) {

    let arr = input.split(" ").map(Number);
    arr.sort((a,b)=>a-b);
    console.log(arr[arr.length-1]);
     console.log(arr[0]);





});
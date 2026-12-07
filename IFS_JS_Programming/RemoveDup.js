const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the arr: ",function(input){
    let arr = input.split(" ").map(Number);
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]){
                let temp = arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }


        }
    }
    let newArr = [];
    for(let i=0;i<arr.length;i++){
        if(i===arr.length-1 || arr[i]!=arr[i+1]){
            newArr.push(arr[i]);
        }

    }
    console.log(newArr);







})
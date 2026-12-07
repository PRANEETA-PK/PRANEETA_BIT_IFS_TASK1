const readline = require("readline");
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
rl.question("Enter the array: ",function(input){
  let arr = input.split(" ").map(Number);
  let sum = 0;
  for(let i=0;i<arr.length;i++){
    sum+=arr[i];
  }
  console.log(sum);



})
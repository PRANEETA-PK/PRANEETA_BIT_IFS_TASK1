const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter a number: ",function(input){



let num = Number(input);
if(num%2==0){
    console.log("Number is Even");
}
else{
    console.log("Number is Odd");
}
rl.close();

});
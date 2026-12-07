const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter the num: ",function(num){
    num = Number(num);
    let fact = 1;
    for(let i=num;i>0;i--){
        fact = fact*i;
    }
    console.log(fact);


});
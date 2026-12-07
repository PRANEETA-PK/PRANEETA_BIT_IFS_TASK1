const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter the number: ",function(num){
    num = Number(num);
    let a = 0;
    let b = 1;
    let temp = 0;
    for(let i=0;i<=num;i++){
        console.log(a);
        temp = a+b;
        a=b;
        b=temp;
        
    }

});
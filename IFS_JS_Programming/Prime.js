const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter the number: ",function(num){
    num = Number(num);
    let found = false;
    for(let i=2;i<num;i++){
        if(num%i==0){
            found=true;
            break;
        }
        
    }
    if(found || num<=1){
        console.log("Number is not Prime");
    }
    else{
        console.log("Number is a Prime");
    }


});
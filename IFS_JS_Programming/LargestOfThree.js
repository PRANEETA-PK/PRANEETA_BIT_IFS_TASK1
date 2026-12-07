const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter num1: ",function(a){
    rl.question("Enter num2: ",function(b){
        rl.question("Enter num3: ",function(c){

        a = Number(a);
        b = Number(b);
        c = Number(c); 
if(a>b && a>c){
    console.log(a +" is largest");
}
else if(b>a && b>c){
    console.log(b +" is largest")
}
else{
    console.log(c +" is largest");
}
        })
    })
});

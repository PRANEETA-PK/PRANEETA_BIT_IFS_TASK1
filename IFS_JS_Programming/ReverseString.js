const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("Enter the String: ",function(s){


 s = String(s);
let s1 = "";
for(let i=s.length-1;i>=0;i--){
    s1+=s[i];
}
console.log(s1);
});
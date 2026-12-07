const readline = require("readline");
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout

});
rl.question("Enter the String: ",function(input){
    let str = String(input);
    str = str.toLowerCase();
    let count = 0;
    for(let c of str){
        if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u'){
            count++;
        }
    }
    console.log(count);
    





})
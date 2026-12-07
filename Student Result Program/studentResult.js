
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter student name: ", function(name) {

    let arr = [];
    function getMarks(i) {
        if(i===5) {
         let total = 0;

            for(let j=0;j<arr.length; j++) {
                total += arr[j];
            }
            let percentage=((total/500)*100).toFixed(2);
            let grade;
            if(percentage >= 90) {
                grade = "A";
            }
            else if(percentage >= 80) {
                grade = "B";
        }
            else if(percentage >= 70) {
                grade = "C";
            }
            else if(percentage >= 60) {
                grade = "D";
            }
            else if(percentage >= 50) {
                grade = "E";
            }
            else {
                grade = "F";
            }

            let result = "PASS";
            for(let j= 0;j < arr.length;j++) {
                if(arr[j] < 35) {
                  result = "FAIL";
                  break;
                }
            }
            console.log("\n----- STUDENT RESULT -----");
            console.log("Student Name:", name);
            console.log("Marks:", arr);
            console.log("Total Marks:",total, "/ 500");
            console.log("Percentage:", percentage + "%");
            console.log("Grade:", grade);
            console.log("Result:", result);
            return;
        }

        rl.question(`Enter marks for subject ${i + 1}: `, function(marks) {
           arr.push(Number(marks));
           getMarks(i + 1);
        });
    }
    getMarks(0);

});

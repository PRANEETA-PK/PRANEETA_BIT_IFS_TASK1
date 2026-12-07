
class Student {

    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateTotal() {
        let total = 0;
        for (let i = 0;i <this.marks.length;i++) {
            total = total + this.marks[i];
        }
        return total;
    }

    calculatePercentage() {
        let total = this.calculateTotal();
        return (total / 500) * 100;
    }
    calculateGrade(percentage) {

        if (percentage >= 90) {
            return "A";
        }
        else if (percentage >= 75) {
            return "B";
        }
        else if (percentage >= 60) {
            return "C";
        }
        else if (percentage >= 35) {
            return "D";
        }
        else {
            return "F";
        }
    }

    checkResult() {

        for (let i = 0; i < this.marks.length; i++) {

            if (this.marks[i] < 35) {
                return "Fail";
            }
        }
        return "Pass";
    }
}

function calculateResult() {

    let name = document.getElementById("studentName").value;
    let marks = [];

    if (name.trim() === "") {
        document.getElementById("result").textContent =
            "Please enter student name";
        return;
    }

    for (let i = 1;i <= 5; i++) {

        let mark = document.getElementById("mark" + i).value;

        if (mark === "") {
            document.getElementById("result").textContent =
                "Please enter marks for all five subjects";
            return;
        }

        mark = Number(mark);

        if (mark < 0 || mark > 100) {
            document.getElementById("result").textContent =
                "Please enter marks between 0 and 100";
            return;
        }
        marks.push(mark);
    }

    let student = new Student(name, marks);
    let total = student.calculateTotal();
    let percentage = student.calculatePercentage();
    let grade = student.calculateGrade(percentage);
    let status = student.checkResult();

    document.getElementById("result").innerHTML =
        "Student Name: " + student.name + "<br>" +
        "Total Marks: " + total + " / 500<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + status;
}


// 1. Variables (let and const)

function showVariables() {

    let studentName = "Praneeta";
    let age = 21;
    const college = "BIT";

    document.getElementById("variableResult").innerHTML =
        "Name: " + studentName + "<br>" +
        "Age: " + age + "<br>" +
        "College: " + college;
}


// 2. Data Types

function showDataTypes() {

    let name = "Praneeta";
    let age = 21;
    let passed = true;
    let marks;
    let address = null;

    document.getElementById("dataTypeResult").innerHTML =
        "Name: " + typeof name + "<br>" +
        "Age: " + typeof age + "<br>" +
        "Passed: " + typeof passed + "<br>" +
        "Marks: " + typeof marks + "<br>" +
        "Address: " + address;
}


// 3. Operators

function showOperators() {

    let a = Number(document.getElementById("op1").value);
    let b = Number(document.getElementById("op2").value);

    if (document.getElementById("op1").value === "" ||
        document.getElementById("op2").value === "") {
        document.getElementById("operatorResult").textContent =
            "Please enter both numbers";
        return;
    }

    document.getElementById("operatorResult").innerHTML =
        "Addition: " + (a + b) + "<br>" +
        "Subtraction: " + (a - b) + "<br>" +
        "Multiplication: " + (a * b) + "<br>" +
        "Division: " + (b !== 0 ? a / b : "Cannot divide by zero") + "<br>" +
        "Greater than: " + (a > b) + "<br>" +
        "Logical AND: " + (a > 0 && b > 0);
}


// 4. Conditional Statements

function checkAge() {

    let age = Number(document.getElementById("age").value);

    if (document.getElementById("age").value === "") {
        document.getElementById("ifResult").textContent =
            "Please enter age";
    }
    else if (age >= 18) {
        document.getElementById("ifResult").textContent =
            "Eligible to vote";
    }
    else {
        document.getElementById("ifResult").textContent =
            "Not eligible to vote";
    }
}


// Switch Statement

function showDay() {

    let day = document.getElementById("day").value;
    let result;

    switch (day) {
        case "1":
            result = "Monday";
            break;

        case "2":
            result = "Tuesday";
            break;
        case "3":
            result = "Wednesday";
            break;

        case "4":
            result = "Thursday";
            break;

        case "5":
            result = "Friday";
            break;

        case "6":
            result = "Saturday";
            break;

        case "7":
            result = "Sunday";
            break;

        default:
            result = "Please select a day";
    }

    document.getElementById("switchResult").textContent = result;
}


// 5. Loops

function showLoops() {

    let result = "";

    // For loop
    result += "For Loop: ";

    for (let i = 1; i <= 5; i++) {
        result += i + " ";
    }

    // While loop
    result += "<br>While Loop: ";

    let j = 1;

    while (j <= 5) {
        result += j + " ";
        j++;
    }

    // Do-while loop
    result += "<br>Do-While Loop: ";

    let k = 1;

    do {
        result += k + " ";
        k++;
    } while (k <= 5);

    document.getElementById("loopResult").innerHTML = result;
}


// 6. Functions

function square(num) {
    return num * num;
}

function showFunction() {

    let num = document.getElementById("functionNum").value;
    if (num === "") {
        document.getElementById("functionResult").textContent =
            "Please enter a number";
        return;
    }

    let result = square(Number(num));
    document.getElementById("functionResult").textContent =
        "Square: " + result;
}


// 7. Arrays and Objects

function showArrayObject() {

    let subjects = ["Java", "JavaScript", "Python"];
    let student = {
        name: "Praneeta",
        age: 21,
        college: "BIT"
    };
    document.getElementById("arrayObjectResult").innerHTML =
        "Subjects: " + subjects.join(", ") + "<br>" +
        "Student Name: " + student.name + "<br>" +
        "Age: " + student.age + "<br>" +
        "College: " + student.college;
}


// 8. Array Methods

function showArrayMethods() {

    let numbers = [10, 20, 30, 40, 50];

    // map()
    let doubled = numbers.map(function(num) {
        return num * 2;
    });

    // filter()
    let greaterNumbers = numbers.filter(function(num) {
        return num > 25;
    });

    // reduce()
    let total = numbers.reduce(function(sum, num) {
        return sum + num;
    }, 0);

    document.getElementById("mapResult").textContent =
        "Map (Doubled): " + doubled.join(", ");

    document.getElementById("filterResult").textContent =
        "Filter (Above 25): " + greaterNumbers.join(", ");

    document.getElementById("reduceResult").textContent =
        "Reduce (Sum): " + total;
}


// 9. Basic ES6 Concepts

function showES6() {

    // Template literals
    let name = "Praneeta";
    let message = `Welcome ${name}`;

    // Arrow function
    const add = (a, b) => a + b;

    // Destructuring
    let student = {
        studentName: "Praneeta",
        course: "CSE"
    };

    let { studentName, course } = student;

    // Spread operator
    let firstArray = [10, 20];
    let secondArray = [...firstArray, 30, 40];

    document.getElementById("es6Result").innerHTML =
        message + "<br>" +
        "Arrow Function Addition: " + add(10, 20) + "<br>" +
        "Destructuring Name: " + studentName + "<br>" +
        "Course: " + course + "<br>" +
        "Spread Operator: " + secondArray.join(", ");
}

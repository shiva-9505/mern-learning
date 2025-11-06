function calculate(num1, num2, opt){
    if (opt === "add") {
        return num1 + num2;
    } else if (opt === "subtraction") {
        return num1 - num2;
    } else if (opt === "multiply") {
        return num1 * num2;
    } else {
        return "Please Select Valid option";
    }
}
console.log("Add:", calculate(10, 5, "add"));
console.log("subtraction:", calculate(10, 5, "subtraction"));
console.log("multiply:", calculate(10, 5, "multiply"));
console.log("Invalid option:", calculate(10, 5, "divide"));

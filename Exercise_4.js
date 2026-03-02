// Angel Gabriel Barrera Rangel ST: 5043
// Exercise 4
// Basic Arithmetic Calculator. Practice: Function declaration, Arithmetic operators, Variables (Let / Const), String interpolation, Clean and readable code structure
// Create a basic calculator in JavaScript that performs the following arithmetic operations: addition, Substraction, Multiplication, Division
// The program must: Define two numeric variables. Implement separate traditional functions for each arithmetic operation. Call the appropiate function. Display the result in a descriptive string message using proper formatting
// Example output: The result of 10 + 5 is 15
// Use correct JavaScript syntax. Follow good naming convetions and clean code practices. Each operation must be implemented in its own function. The result must be printed as a formatted string (not just the raw number).
// Use let or const appropriately. Use return inside functions. Use template literals (recommended) for string formatting.
//Example of formatting style: console.log ('The result of ${sum1} + ${sum2} is ${result}');
//Change the tradition functions to arrow functions (arrow functions do not need a return statement for this specific case). Add validation when needed.
// Get user input for the two numbers
// Get user input for the operation to perform (e.g., +, -, *, /)
// Perform the selected operation and display the result
let num1 = parseFloat(prompt("Enter the first number:")); // Using parseFloat to convert the input string to a number, allowing for decimal values.
let operation = prompt("Enter the operation to perform (+, -, *, /):"); // Get user input for the operation to perform
let num2 = parseFloat(prompt("Enter the second number:")); 
const add = (a, b) => a + b; // Arrow function for addition, takes two parameters a and b, and returns their sum, its the same for all other operations.
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) { // validation to prevent division by zero
        return "Error: Division by zero is not allowed.";
    } else {
        return a / b;
    }
};
let result; 
switch (operation) { // Switch statement to determine which operation to perform based on user input
    case "+":
        result = add(num1, num2); // Call the add function with num1 and num2 as arguments, and store the result in the variable result
        console.log(`The result of ${num1} + ${num2} is ${result}`); // Use template literals to format the output string, displaying the operation and the result
        break;
    case "-":
        result = subtract(num1, num2);
        console.log(`The result of ${num1} - ${num2} is ${result}`);
        break;
    case "*":
        result = multiply(num1, num2);
        console.log(`The result of ${num1} * ${num2} is ${result}`);
        break;
    case "/":
        result = divide(num1, num2);
        console.log(`The result of ${num1} / ${num2} is ${result}`);

        break;
    default:
        console.log("Invalid operation. Please enter one of the following: +, -, *, /"); // Default case to handle invalid operation input, prompting the user to enter a valid operation
        break;
}



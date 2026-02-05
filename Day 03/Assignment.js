//Part A: if-else Statements
//problem 1: Number Sign
let num = -5;
if (num<0){
    console.log("Negative number");
} else if(num>0){
    console.log("Positive number");
} else if (num=0){
    console.log("Zer9");
}
//Output : Negative number

//Problem 2:Eligible for license
let age = 17;
if (age>=18){
    console.log("Eligible For license");   
} else {
    console.log("Not eligible for license");
};
//output:Not eligible for license

//Problem 3:Grade Calculator
let marks = 85;
if (marks>=90){
    console.log("Grade: A" );
}else if (marks>=80){
    console.log("Grade: B");
}else if (marks>=70){
    console.log("Grade: C");
}else if (marks>=60){
    console.log("Grade: D");
}else if (marks<60){
    console,onabort("Fail");
}
//output: Grade: B

//Part B:Logical operators
//Problem 4:Login system
let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345"){
    console.log("Login successful");
}else {
    console.log("Login Failed");
}
//output : Login successfull

//Problem 5: Weekend Check
let day = "Monday";
if (day === "Sunday" || day === "Saturday"){
    console.log("Weekend");
}else {
    console.log("Weekday");
}
//output: Weekday

//problem 6: Ticket pricing
let age1 = 25;
if (age1 < 12){
    console.log("Ticekt price: $5");
}else if (age1 >= 12 && age1 < 60){
    console.log("Ticket price: $8");
}else if(age>60){
    console.log("Ticket price: $6");
}
//output: Ticket price: $8

//Problem 7: Free Shipping
let orderTotal = 40;
let isPremium = true;

if (orderTotal >= "$50" || isPremium === true){
    console.log("free Shipping")
}else {
    console.log("Shipping Charges apply");
}
//Output : Free shipping

//Part C: Nested Conditionals
//Problem 8: Pass or Fail with distinction

let marks2 = 75;
if (marks2 >= 33){
    if(marks2 >= 80){
        console.log("Pass with distinction")
    }
    console.log("Pass");
    
}else {
    console.log("Failed");
}
//Output:Pass

//Problem 9: Temperature and Rain
let Temperature = 25;
let isRaining = false;

if (Temperature > 30){
    console.log("Hot day");

} else if ( Temperature >= 20 && Temperature < 30)
     if(isRaining){
        console.log( "Pleasant but rainy");
    } else {
        console.log(" Perfect weather");
}else {
    console.log("Cold day")
};
//Output: Perfect Weather

//Part D: Switch Statement
//Problem 10: Day of the week
let dayNum = 3;
switch(dayNum){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursay");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Weekend");
        break;
         default: 
        console.log( "Invalid Day number" );
        break;
    
}
//output : Wednesday

//Problem 11: Traffic light
let signal = "yellow";
switch(signal){
        case "red":
            console.log("Stop");
        case "yellow":
            console.log("Slow down");
            break;
        case "green":
            console.log("Go");
            break;
        default:
        console.log("Invalid Signal");
};
//output : slow down

//Problem 12: Month to season
let month = 7;
switch(month){
    case 3:
    case 4:
    case 5:
        console.log("spring");
        break;
    
    case 6:
    case 7:
        case 8:
            console.log("Summer");
            break;
    case 9:
    case 10:
    case 11:
        console.log("Fall");
        break;
    
}
//output: Summer

//Part E: Truthy and Falsy
 let username1 ="";
 if (username1){
    console.log("Welcome"+ username1);
 } else {
    console.log("Please enter a username");
 }
// output: Please enter a username

//Problem 14: Score Check
let score = 0;
if(score){
    console.log(score);
} else {
    console.log( "No score yet");
}
//output: No Score yet

//Part F: Combining Everything
//Problem 15: Voting Eligibility
let age2 = 20;
let isCitizen = true;
let hasVoted = false;
if(age2 >= 18 && isCitizen && !hasVoted){
    console.log("you can vote");
} else {
   console.log("you cannot vote");  
}
//output: you cannot vote
        
//Problem 16: Discount Calculator
let total = 120;
let isPremium1 = false;
if (isPremium1) {
  total *= 0.8;   // 20% off
} else if (total > 100) {
  total *= 0.85;  // 15% off
} else if (total > 50) {
  total *= 0.90;  // 10% off
}
console.log("Final amount: " + total);
//output: Final amount: 102

let num2 = 15;
if (num2 % 3 === 0 && num2 % 5 === 0) {
  console.log("FizzBuzz");   // divisible by both
} else if (num2 % 3 === 0) {
  console.log("Fizz");       // divisible by 3 only
} else if (num2 % 5 === 0) {
  console.log("Buzz");       // divisible by 5 only
} else {
  console.log(num2);          // not divisible by 3 or 5
}
// output: FizzBuzz

//Part G: User Interaction
//Problem 18: Age Input
let age3 = Number(prompt("Enter your age"));
if(age >= 18){
    alert("you can vote");
} else{
    alert("you cannot vote");
}

/*//Problem 19: Simple Calculator
let num1a = Number(prompt("Enter your Firstnumber"));
let num2a = Number(prompt("Enter your Secondnumber"));
let operator = prompt("Enter operatorr (+, -, *, /): ");
switch(operator){
    case "+":
        result = num1a+num2a;
        break;
    case "-":
        result = num1a-num2a;
        break;
    case "*":
        result = num1a*num2a;
        break;
    case "/":
        result = num1a/num2a;
        break;
    default: "Invalid operator"
    break;
}
alert("Result:" +result);*/

//Problem 20: Number Guessing
let secretNumber = 7;
let guess = Number(prompt("Guess the number:"));

if (guess === secretNumber) {
  alert("Congratulations!");
} else if (guess > secretNumber) {
  alert("Too high!");
} else {
  alert("Too low!");
}

//Part H: Challenge Problems
//Problem 21: Golden String
let str = "Amazing";

if ((str.startsWith("A") || str.startsWith("a")) && str.length > 5) {
  console.log("Golden string");
} else {
  console.log("Not golden");
}
//output: Golden string

//Problem 22: Largest of Three
let num1b = 45;
let num2b = 67;
let num3 = 52;

if (num1b >= num2b && num1b >= num3) {
  console.log("Largest: " + num1b);
} else if (num2b >= num1b && num2b >= num3) {
  console.log("Largest: " + num2b);
} else {
  console.log("Largest: " + num3);
}
//output: Largest:67;

//Problem 23: Quarterly Months
let quarter = 2;

switch (quarter) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June");
    break;
  case 3:
    console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Invalid quarter");
}
// output: April, May, June

//Problem 24: Divisibility by 10
let num4 = Number(prompt("Enter a number:"));

if (num4 % 10 === 0) {
  console.log("Good");
} else {
  console.log("Bad");
}
//Problem 25: Multiple of 7
 let num5 = 14;

if (num % 7 === 0) {
  if (num5 % 2 === 0) {
    console.log("Special number");
  } else {
    console.log("Lucky number");
  }
} else {
  console.log("Regular number");
}
//output:Special number 

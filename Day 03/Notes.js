// The If Statement
if (condition) {
    // code executes if conditon is true
}

//Example 01 : Driver's license check
let driverAge = 20;
if (driverAge >= 20){
    console.log("Eligible for License");
}

//Example 02: Temperature
let Temperature = 35;
if (Temperature>30){
    console.log("It's too hot");
}

//Example 03: Password Validation
let Password = "secure123"
if (Password.length>=8){
    console.log("Strong password")
}

//The else if statement
if (condition1){
    //code if condition1 is true
}else if(condition2){
    //code if condiition2 is ture
}else if(condition3){
    //code if condiition2 is ture
}

//Example 1 : Grading System
let score = 75;
if (score>=90){
    console.log("Grade A+")
}else if (score>=75){
    console.log("Grade A")
}else if (score>=60){
    console.log("Grade B")
}else if (score>=33){
    console.log("Grade C")
}
//Output: Grade A

//Example 2 : Traffic speed check
let speed = 85;
if (speed>100){
    console.log("Server speeding - Heavy fine");
} else if (speed>80){
    console.log("Speeding Warning");
} else if (speed>60){
    console.log("Normal speed");
}
//Output : Speeding Warning



//Example 3 :Age Category
let age = 35;
if ( age >= 60){
    console.log("Senior Citizen")
} else if (age >= 18){
    console.log("Adult")
} else if (age >= 13){
    console.log("Teenager")
}
//output: Adult

//Once one condition is true,the rest are skipped
let num = 50;
if (num >10){
    console.log("Greater than 10"); // this executes
}else if (num>30){
    console.log("greater than 30"); // this is skipped (even though true)
}else if (num >40){
    console.log("greater than 40"); // this also skipped
}
//output : Greater than 10


// the else statement
if (condition){
    //code if true
} else(condition){
    //code if false
}

//Example 1: Voting Eligibility
let age = 16;
if (age>=18){
    console.log("You can vote");
} else {
    console.log("You cant vote");

}
//output: You cant vote

//Example: 2 : Even or odd
let number = 7;
if (number%2 === 0){
    console.log("Number is Even" )
} else {
    console.log("Number is odd");

}
//output: Number is odd

//Example 3: Complete chain
let temperture = 15;
if (temperture>30){
    console.log("Hot");
} else if (temperture>20){
    console.log("Warm")
} else if (temperture>10){
    console.log("Cool")
}else{
    console.log("Cold");
}
//output:Cool

//Example 4 : login system
let username = "admin";
let password2 = "1234";

if (username === "admin" && password2==="1234"){
    console.log("Login successfull");
}else{
    console.log("Invalid credentials");
}
//output : Login successfull
 
//Nested conditions
//Exapmle 1: Exam Results
let marks = 85;
if(marks>=33){
    if(marks>=80){
        console.log("Outstanding");

    }else {
        console.log("Pass");
    }
 } else {
        console.log("Better luck next time");
    };
    // output:Outstanding

//Example 2: Age and Ticket pricing
let age = 25;
let isStudent = true;

if (age<18){
    console.log("Child Ticket:$5");

}else{
    if (isStudent){
        console.log("Student ticket is :$8");

    }else {
        console.log("Ault")
    };

}
//Example 3:Number classification
let num = 15;
if (num>0){
    if (num%2===0){
        console.log("Positive even number");
    } else {
        console.log("pOsitive odd number");
    }
} else if(num<0){
    console.log("Negative number");
    
}else {
    console.log("Zero");
}
//output:positvie odd number

//Too many nested level make code hard to read:
//Avoid this!
if(condition1){
if(condition2){
if(condition3){
if(condition4){
    //Too Deep!
}
}
}
}

//Logical operators
//1.Logical AND(&&)
//Example 1: Driver Eligibility
let age =25;
let hasLicense = true;

if (age>=18 && hasLicense){
    console.log("Can drive");

} else {
    console.log("Cannot drive");
}

//output:Can Drive

//Example 2: Grade Range
let score1=85;

if(score>= 80 && score1<= 100){
    console.log("Grade A");
} 
//Output : Grade A
//85>=80(true)AND 85<=100(true)-->both true

//Example 3: Login Validation
let username2 = "admin";
let password = "secret";
if (username2 === "admin" && password === "secret") {
 console.log("Access granted");
} else {
 console.log("Access denied");
}
// Output: Access granted

//2.Logical OR (||)
//Example 1:Weekend check
let day = "Saturday";
if (day === "Saturday" || day === "Sunday"){
    console.log("It's Weekend")''
}
//output : it's Weekend

//Example 2 :Free Admission
let age = 65;
if (age < 5 || age > 60) {
 console.log("Free admission");
} else {
 console.log("Regular price");
}
// Output: Free admission

//Example 3: Holiday or Birthday
let isHoliday = false;
let isBirthday = true;
if (isHoliday || isBirthday) {
 console.log("Day off!");
}
// Output: Day off!

//Example 4:Emergency Contact
let isEmergency = true;
let isVIP = false;
if (isEmergency || isVIP) {
 console.log("Priority access");
}
// Output: Priority access

//3.Logical NOT (!)
//Example 1: Not logged in

let isLoggedin = false;

if (!isLoggedin){
    console.log("Please log in");

}
//output :Please log in

//Example 2: Not a Weekend
let isWeekend = false
if (!isWeekend) {
 console.log("Time to work!");
}
// Output: Time to work!

//Example 3: Inverting Conditions
console.log(!(5 > 3)); // false (inverts true)
console.log(!(10 < 2)); // true (inverts false)
console.log(!true); // false
console.log(!false); // true

//Example 4: Not Empty
let username3 = "";
if (!username3) {
 console.log("Username is required");
}
// Output: Username is required
// empty string is falsy, !falsy = true

//Combining logical operators
//Example 1: Voting Eligibility
let age = 25;
let isCitizen = true;{}
let hasVoted = false;

if (age>=18 && isCitizen && !hasVoted){
    console.log("Eligible to vote");
}
//output: Eligible to vote
//Example 2: Discount Eligibility
let age1 = 70;
let isStudent1 = false;
if (age1 > 60 || isStudent1) {
 console.log("10% discount applies");
}
// Output: 10% discount applies
// age > 60 is true

//Example 3: Access Control
let isAdmin = false;
let isModerator = true;
let isOwner = false;
if (isAdmin || isModerator || isOwner) {
 console.log("Access granted");
}
// Output: Access granted

//Example 4: Complex Validation
let temperature = 25;
let isRaining = false;
if ((temperature > 20 && temperature < 30) && !isRaining) {
 console.log("Perfect weather for a picnic!");
}
// Output: Perfect weather for a picnic!

//Operator precedence
//1.(!)NOT - highest prcedence
//2.(&&)AND - 
//3.(||)OR - lowest precedence 
let result = true || false && false;
// Evaluates as: true || (false && false)
// = true || false
// = true
// Use parentheses for clarity
let clearer = (true || false) && false; // = false

//Truthy and Falsy values
//Every JS value has an inherent boolean nature when use in conditions

//Example 1: Checking Strings
let username7 = "";
if (username7) {
 console.log("Welcome, " + username);
} else {
 console.log("Please enter a username");
}
// Output: Please enter a username
// Empty string is falsy

//Example 2: Checking Numbers
let score4 = 0;
if (score4) {
 console.log("You have " + score + " points");
} else {
 console.log("No points yet");
}
// Output: No points yet
// 0 is falsy

//Example 3: Multiple Checks
if ("hello") {
 console.log("Truthy!"); // This runs
}
if (0) {
 console.log("This won't run"); // 0 is falsy
}
if ("") {
 console.log("This won't run"); // Empty string is falsy
}
if ([]) {
 console.log("Arrays are truthy!"); // This runs
}
// Output:
// Truthy!
// Arrays are truthy!

//Example 4: Practical Use
let userInput = prompt("Enter your name:");
if (userInput) {
 alert("Hello, " + userInput);
} else {
 alert("You didn't enter a name");
}
// If user enters nothing or cancels, empty string is falsy

//The Switch Statement
//Syntax
switch (expression) {
 case value1:
 // code if expression === value1
 break;
 case value2:
 // code if expression === value2
 break;
 default:
 // code if no cases match
}

//Example 1: Traffic Light
let signal = "yellow"

switch(signal){
    case"red":
    console.log("Stop");
    break;
    case "Yellow":
    console.log("Caution");
    break;
    case "green":
        console.log("Go");
        break;
        default:
            console.log("Invalid signal");
}

//output : caution

//Example 2: Day of the Week
let day_ = 5;

switch(day_){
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
        
}
//Output: Friday

//Example 3: Multiple Cases for Same Code
let day7 = "Saturday";
switch(day7) {
 case "Saturday":
 case "Sunday":
 console.log("Weekend!");
 break;
 case "Monday":
 case "Tuesday":
 case "Wednesday":
 case "Thursday":
 case "Friday":
 console.log("Weekday");
 break;
 default:
 console.log("Invalid day");
}
// Output: Weekend!

//Example 4: Grade Feedback
let grade = "C";
switch(grade) {
 case "A":
 console.log("Excellent work!");
 break;
 case "B":
 console.log("Good job!");
 break;
 case "C":
 console.log("You passed");
 break;
 case "D":
 console.log("Needs improvement");
 break;
 case "F":
 console.log("Failed");
 break;
 default:
 console.log("Invalid grade");
}
// Output: You passed

//Example 5: What Happens Without break
let signal1 = "yellow";
switch(signal1) {
 case "yellow":
 console.log("Caution");
 // Missing break!
 case "green":
 console.log("Go");
 break;
 default:
 console.log("Invalid");
}
// Output:
// Caution
// Go
// (Falls through to next case!)

// Better with switch
let color = "blue";
switch(color) {
 case "red": /* ... */
 case "blue": /* ... */
}
// Better with if-else
let age = 25;
if (age < 18) { }
else if (age >= 18 && age < 65) { }
else { }

//User Interaction: Alerts() and prompts()
//1.alert()
//Displays a message box to the user. Blocks code execution until user clicks "OK".

alert("Your message here");

//Example 1: Simple Message
alert("Welcome to our website!");

//Example 2: With Variables
let userName = "Alice";
alert("Hello, " + userName + "!");
// Shows: Hello, Alice!

//Example 3: With Template Literals
let score = 95;
alert(`Your score is ${score}!`);
// Shows: Your score is 95!

//Example 4: Notification
alert("File has been deleted successfully");

//2.prompt()
//Displays a dialog box asking for user input. Returns the entered value as a string.
//syntax
let variable = prompt("Your question");

//Type conversion
//prompt() always returns a string, even if the user types a number!

let age = prompt("Enter your age:");
console.log(typeof age); // "string"
// Convert to number
let ageNum = Number(age);
console.log(typeof ageNum); // "number

//Example 1: Getting a Name
let user1Name = prompt("What is your name?");
console.log("Hello, " + user1Name);

//Example 2: Getting Age with Conversion
let ageStr = prompt("Enter your age:");
let age = Number(ageStr);
if (age >= 18) {
 alert("You are an adult");
} else {
 alert("You are a minor");
}

//Example 3: With Default Value
let color = prompt("Favorite color?", "blue");
console.log(color);
// If user leaves empty and clicks OK, returns "blue"

//Example 4: Calculator
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let sum = num1 + num2;
alert(`The sum is: ${sum}`);

//Combining prompt() with Conditionals

//Example 1: Temperature Check
let temp = Number(prompt("What's the temperature?"));
if (temp > 30) {
 alert("It's hot!");
} else if (temp > 20) {
 alert("It's warm");
} else {
 alert("It's cold");
}

//Example 2: Grade Calculator
let score = Number(prompt("Enter your score:"));
let grade;
if (score >= 90) {
 grade = "A";
} else if (score >= 80) {
 grade = "B";
} else if (score >= 70) {
 grade = "C";
} else {
 grade = "F";
}
alert(`Your grade is: ${grade}`);

//Example 3: Simple Login
let username = prompt("Enter username:");
let password = prompt("Enter password:");
if (username === "admin" && password === "1234") {
 alert("Login successful!");
} else {
 alert("Invalid credentials");
}

//Example 4: Number Guessing
let secretNumber = 7;
let guess = Number(prompt("Guess the number (1-10):"));
if (guess === secretNumber) {
 alert("Correct! You won!");
} else {
 alert("Wrong! The number was " + secretNumber);
}

//Practice Examples
//Example 1: Divisibility Checker
let num = Number(prompt("Enter a number:"));
if (num % 10 === 0) {
 console.log("Good");
} else {
 console.log("Bad");
}

//Example 2: User Profile
let name = prompt("What is your name?");
let age = prompt("What is your age?");
alert(`${name} is ${age} years old.`);

//Example 3: Quarterly Months
let quarter = Number(prompt("Enter quarter (1-4):"));
switch(quarter) {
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

//Example 4: Golden String
let str = prompt("Enter a string:");
if ((str[0] === 'A' || str[0] === 'a') && str.length > 5) {
 console.log("Golden string!");
} else {
 console.log("Not a golden string");
}

//Example 5: Largest of Three Numbers
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let num3 = Number(prompt("Enter third number:"));
let largest;
if (num1 >= num2 && num1 >= num3) {
 largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
 largest = num2;
} else {
 largest = num3;
}
alert(`The largest number is: ${largest}`);

//Example 6: Shopping Discount
let total = Number(prompt("Enter cart total:"));
if (total > 100) {
 let discount = total * 0.2; // 20% off
 total = total -- discount;
 alert(`20% discount applied! New total: $${total}`);
} else if (total > 50) {
 let discount = total * 0.1; // 10% off
 total = total -- discount;
 alert(`10% discount applied! New total: $${total}`);
} else {
 alert(`Total: $${total}`);
}

//Example 7: Leap Year Checker
let year = Number(prompt("Enter a year:"));
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
 alert(`${year} is a leap year`);
} else {
 alert(`${year} is not a leap year`);
}


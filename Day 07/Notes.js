//JavaScript Day 7: Functions & Scopes

//Function Definition
function sayHello() {
    console.log("Hello,World!");
}

//Function Calling 
sayHello(); // output: Hello,World!

//Example 1: Simple greeting function
function greet() {
    console.log("Welcome to JavaScript");

}
greet(); //Welcome to JavaScript
greet();//Welcome to JavaScript

//Example 2: Display a message
function showMessage(){
    console.log("Learning function is fun!");
}
showMessage();

//Example 3: Multiple actions in one function
function introduction(){
    console.log("My name is JavaScript");
    console.log("I was created in 1995");
    console.log("I run in browser");
}
introduction();

//Functions with Arguments

//Example 1: Personalized greeting
function greetUser(name){
    console.log("Hello,"+name+"!");

}
greetUser("Alice");
greetUser("Bob");
greetUser("Charlie");


//Example 2: Calculate sum of two numbers
function addNumber(a,b) {
    let sum = a + b;
    console.log("Sum is:"+sum);
}
addNumber(5,3);
addNumber(10,20);

//Example 3: Calculate average of three numbers
function calcAverage(a,b,c) {
    let avg = (a + b + c)/3;
    console.log(avg);
}
calcAverage(10, 20, 30);
calcAverage(85, 90, 95);


//Example 4: Create personalized messages
function createMessage(name, age){
    console.log(name+"is"+age+"year old");

}
createMessage("Sarah",25);
createMessage("Tom", 30);


//Example 5: Calculate rectangle area

function CalculateArea(length, width){
    let area = length + width;
    console.log("Area is:",area);

}
CalculateArea(5, 10);
CalculateArea(7, 3);

//3. The return Keyword
//Example 1: Return sum of two numbers
 function sum(a,b){
    return a+b;
 }
 let result = sum(10, 5);
 console.log(result);

 let total = sum(100, 200);
 console.log(total);

 //Example 2: Return product of two numbers

 function multiply(x,y) {
    return x*y;
 }
 let answer = multiply(4,5);
 console.log(answer);

 console.log(multiply(3,7));


// Example 3: Code after return never runs
function test() {
    return 10;
    console.log("This will never print");
    return 20;
}
let value =test();
console.log(value);

//Example 4: Using return value in calculations
function getPrice() {
    return 50;
}
let price = getPrice();
let tax = price*0.1;
let total1 = price + tax;
console.log(total1);

//Example 5: Return string
function getGreeting(name) {
    return "Hello,"+ name;
}
let message = getGreeting("Alice");
console.log(message);

console.log(getGreeting("Bob"));


//4. Understanding Scope
//Example 1: Basic function scope
function showScore() {
 let score = 100; // Function scope
 console.log(score); // Works!
}
showScore(); // Output: 100
// console.log(score); // Error: score is not defined

//Example 2: Each function has its own scope
function func1() {
 let x = 10;
 console.log(x); // 10
}
function func2() {
 let x = 20;
 console.log(x); // 20
}
func1(); // Output: 10
func2(); // Output: 20

//Block Scope
//Example 3: Block scope with if statement
if (true) {
 let temp = 42;
 console.log(temp); // Works: 42
}
// console.log(temp); // Error: temp is not defined

//Example 4: Block scope with loops
for (let i = 0; i < 3; i++) {
 console.log(i); // 0, 1, 2
}
//console.log(i); // Error: i is not defined

//Example 5: Block scope with curly braces
{
 let secret = "Hidden";
 console.log(secret); // Works: Hidden
}
//console.log(secret); // Error: secret is not defined

//5. Lexical Scope
//Example 1: Inner function accessing outer variable
function outer() {
 let x = 5;

 function inner() {
 console.log(x); // Inner can see 'x'
 }

 inner();
}
outer(); // Output: 5

//Example 2: Multiple levels of nesting
function level1() {
 let a = 10;

 function level2() {
 let b = 20;

 function level3() {
 console.log(a); // Can see 'a'
 console.log(b); // Can see 'b'
 }

 level3();
 }

 level2();
}
level1();

//Example 3: Outer cannot access inner variables

function outer() {
 function inner() {
 let secret = "Hidden";
 }

 inner();
 //console.log(secret); // Error: secret is not defined
}
outer();

//Example 4: Using outer parameters in inner function
function greet(name) {
 function createMessage() {
 return "Hello, " + name;
 }

 console.log(createMessage());
}
greet("Alice"); // Output: Hello, Alice

//6. Function Expressions
//Example 1: Basic function expression
const multiply1 = function(a, b) {
 return a * b;
};
console.log(multiply1(4, 5)); // Output: 20
console.log(multiply1(10, 3)); // Output: 30

//Example 2: Function expression with greeting
const sayHi = function(name) {
 console.log("Hi, " + name + "!");
};
sayHi("Tom"); // Output: Hi, Tom!
sayHi("Sarah"); // Output: Hi, Sarah!

//Example 3: Arrow function (modern syntax)
const square = (num) => {
 return num * num;
};
console.log(square(5)); // Output: 25
console.log(square(10)); // Output: 100


//Example 4: Storing different functions
const add = function(a, b) {
 return a + b;
};
const subtract = function(a, b) {
 return a - b;
};
console.log(add(10, 5)); // Output: 15
console.log(subtract(10, 5)); // Output: 5

// Higher-Order Functions

function repeatTask(func, n) {
 for (let i = 0; i < n; i++) {
 func();
 }
}
const alertUser = () => {
 console.log("Alert!");
};
repeatTask(alertUser, 3);

//Example 2: Apply discount to price
function applyDiscount(price, discountFunc) {
 return discountFunc(price);
}
const tenPercent = (price) => price * 0.9;
const twentyPercent = (price) => price * 0.8;
console.log(applyDiscount(100, tenPercent)); // Output: 90
console.log(applyDiscount(100, twentyPercent)); // Output: 80

//Example 3: Execute different operations
function calculate(a, b, operation) {
 return operation(a, b);
}
const add1 = (x, y) => x + y;
const multiply2 = (x, y) => x * y;
console.log(calculate(5, 3, add1)); // Output: 8
console.log(calculate(5, 3, multiply2)); // Output: 15

//Example 4: Process array elements
function processArray(arr, processor) {
 for (let i = 0; i < arr.length; i++) {
 processor(arr[i]);
 }
}
const printDouble = (num) => {
 console.log(num * 2);
};
processArray([1, 2, 3], printDouble);

//Methods
//Traditional Syntax
const car = {
 brand: "Tesla",
 start: function() {
 console.log("Engine on");
 },
 stop: function() {
 console.log("Engine off");
 }
};
car.start(); // Output: Engine on
car.stop(); // Output: Engine off

/*
//Modern Shorthand Syntax (Preferred)
const mathTools = {
 add(a, b) {
 return a + b;
 },
 subtract(a, b) {
 return a - b;
 }
};
console.log(mathTools.add(5, 3)); // Output: 8
console.log(mathTools.subtract(10, 4)); // Output: 6

//Example 1: Calculator object
const calculator = {
 add(a, b) {
 return a + b;
 },
 multiply(a, b) {
 return a * b;
 }
};
console.log(calculator.add(10, 5)); // Output: 15
console.log(calculator.multiply(4, 7)); // Output: 28

//Example 2: Person object with methods
const person = {
 name: "Alice",
 greet() {
 console.log("Hello, I am " + this.name);
 },
 sayAge(age) {
 console.log("I am " + age + " years old");
 }
};
person.greet(); // Output: Hello, I am Alice
person.sayAge(25); // Output: I am 25 years old

//Example 3: Bank account object
const account = {
 balance: 1000,
 deposit(amount) {
 this.balance = this.balance + amount;
 console.log("New balance: " + this.balance);
 },
 withdraw(amount) {
 this.balance = this.balance - amount;
 console.log("New balance: " + this.balance);
 }
};
account.deposit(500); // Output: New balance: 1500
account.withdraw(200); // Output: New balance: 1300


//Example 4: String formatter object
const formatter = {
 toUpper(str) {
 return str.toUpperCase();
 },
 toLower(str) {
 return str.toLowerCase();
 },
 trim(str) {
 return str.trim();
 }
};
console.log(formatter.toUpper("hello")); // Output: HELLO
console.log(formatter.toLower("WORLD")); // Output: world
console.log(formatter.trim(" spaces ")); // Output: spaces

//Example 5: Counter object
const counter = {
 count: 0,
 increment() {
 this.count++;
 console.log("Count: " + this.count);
 },
 reset() {
 this.count = 0;
 console.log("Counter reset");
 }
};
counter.increment(); // Output: Count: 1
counter.increment(); // Output: Count: 2
counter.reset(); // Output: Counter reset

*/



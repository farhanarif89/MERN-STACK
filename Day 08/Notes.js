//JavaScript Day 8: Modern JavaScript Features
//1.The this Keyword
//Example 1:Student object
const student ={
    name:"Farhan",
    eng: 87,
    math:67,
    phy:77,
    getAvg(){
        let avg = (this.eng+this.math+this.phy)/3;
        console.log(`${this.name} got avg marks =${avg}`);
    
    }
}
student.getAvg();

//Example2: Bank Account
const account = {
    holder:"Sarah",
    balance:5000,
    deposit(amount){
        this.balance += amount;
        console.log(`${this.holder} deposited $${amount},New balance:$${this .balance}`);

    },
    
    deducted (amount){
        this.balance -= amount;
        console.log(`${this.holder} withdrawl $${amount},New balance:$${this.balance}`);

    }
}
account.deposit(500);
account.deducted(1000);

//Example 3: Shopping Cart
const cart = {
    items:["Apple","Banana"],
    total:2,
    addItem(item){
        this.items.push(item);
        this.total=this.items.length;
        console.log(`Added ${item},Total items: ${this.total}`);

    }
}
cart.addItem("Orange");

//2. Exception Handling: try & catch
//Example 1: Handling Missing Variables
console.log("Program starts");
try{
    console.log(undefinedVariable);
} catch (err){
    console.log("Caught an error: Variable not found");

}
console.log("Program continues");

//Example 2: Division Error
function divide(a,b){
    try {
        if(b===0){
            throw "Cannot divide by zero!";
        }
        return a/b;
    
    } catch(err){
        console.log("Error:",err);
        return null;
    }
}
console.log(divide(10,2));
console.log((10,0));

// /Example 3: User Input Validation
function validateAge(age){
    try {
        if(age<0){
            throw "Age cannot be negative!";

        }
        if (age>150){
            throw "Age seems unrealistic!";

        }
        console.log(`Valid age:${age}`);
    } catch (err){
        console.log("Validation Error:",err)
    }
}
validateAge(25);
validateAge(-5);
validateAge(200);

//3. Arrow Functions
//Example 1: Basic Arrow Function
const greet = (name) => {
    return `Hello,${name}!`;
}
console.log(greet("John"));

//Example 2: Implicit Return
const square = (num)=> num*num;
console.log(square(5));
console.log(square(10));

//Example 3: Single Parameter 
const double = num=>num*2
console.log(double(9));

//Example 4: Multiple Statements
const calculateTotal = (price,tax)=>{
    let total = price +(price*tax);
    return total;
};
console.log(calculateTotal(100,0.1));

//Example 5: Array Methods with Arrow Functions
let numbers = [1,2,3,4,5];
let doubled = numbers.map(num=>num*2);
console.log(doubled);

let evens = numbers.filter(num => num % 2 === 0);
console.log(evens); 

//4. Timing Events: setTimeout & setInterval
//Example 1: Simple Delay

console.log("Starting...");

setTimeout(()=>{
    console.log("This appears after 3 seconds");
},3000);
console.log("Continuing...");

//Example 2: Delayed Greeting
function greetUser(name){
    setTimeout(() => {
        console.log(`Welcome back,${name}!`);
    }, 2500);
}
greetUser("Farhan");

//setInterval - Execute Code Repeatedly
//Example 3: Repeating Counter

let Count = 0;

let id = setInterval(() => {
    Count++;
    console.log(`Count:${Count}`);

    if(Count === 5){
        clearInterval(id);
        console.log("Counter stopped");
    }
}, 1500);

//Example 4: Clock Display
/*let seconds = 0;

setInterval(() => {
   seconds++;
   if (seconds === 15) {
 clearInterval(seconds); // Stop after 5 times
 console.log("Counter stopped!");
 }
   console.log(`Elapsed time: ${seconds}`); 
}, 1000);
*/

//Example 5: Stopping an Interval
let intervalId = setInterval(()=>{
    console.log("Repeating message...");
},2000);

setTimeout(() => {
    clearInterval(intervalId);
    console.log("Interval stopped!");
}, 10000);

//5. this with Arrow Functions
//Example 1: The Problem with Regular Functions
const student1 = {
    name:"Alex",
    marks:99,

    getName: function(){
        return this.name;
    },

    getmarks: ()=>{
        return this.marks
    }
};

console.log(student1.getName());
console.log(student1.getmarks());

//Example 2: Arrow Functions in Callbacks
const user = {
 name: "Sarah",
 greet: function() {
 // Regular function loses 'this' in setTimeout
 setTimeout(function() {
 console.log(`Hello ${this.name}`); // undefined!
 }, 1000);
 }
};
user.greet();

//Example 3: Solution with Arrow Function
const user1 = {
 name: "Sarah",
 greet: function() {
 // Arrow function keeps 'this' from parent
 setTimeout(() => {
 console.log(`Hello ${this.name}`); // Works!
 }, 1000);
 }
};
user1.greet(); // Hello Sarah (after 1 second)

//Example 4: Practical Use Case
/*const counter = {
 count: 0,
 start: function() {
 // Arrow function maintains 'this' reference to counter
 setInterval(() => {
 this.count++;
 console.log(this.count);
 }, 1000);
 }
};
counter.start(); // Counts: 1, 2, 3, 4...
*/
//Example 5: When NOT to Use Arrow Functions
const calculator = {
 value: 0,

 // DON'T use arrow function for object methods
 add: (num) => {
 this.value += num; // Won't work!
 },

 // DO use regular function for object methods
 subtract: function(num) {
 this.value -= num; // Works!
 }
}
// Case Senstive
let Userage = 25;
let userage = 30;
let UserAge = 35;
let USERAGE = 40;

// These are four different variables
console.log(Userage);
console.log(userage);
console.log(UserAge);
console.log(USERAGE);

let let = 27;  //Invalid  
let if = 45;    //Invalid
let function= 49; //Invalid

let letVariable = 27;
let ifCondition = 45;
let functionName = 43;

// Hyphern vs Underscores
//invalid
let user-name = "Alice";  //JS thinks : user minus name

//valid
let user_name = "Alice";  //Underscore is allowed

//Starting with Numbers
//Invalid
let 1stPlace="Gold"; //Cannot start with digit
let 99balloons=99;  // Cannot start with digit

//Valid
let firstPlace ="Gold";  //Spell out the numbers
let balloons99 = 99;     // number at the end is fine

//Special Characters 
//Invalid
let my$variable = 10; // This is Valid
let my#variable = 10;   // # is not allowed

//Remember: Only _ and $ are allowed as Special Characters 
let my_variable = 10;
let $myvariable=35;

//Naming Conventions
//Variables
let firstName1 = 'john';
let lastName2 = 'Doe';
let dateOfBirth=13-05-1986;
let emailAddress = "john123@gmail.com"

//Functions
function calculateAge(birthYear){
    return 2024 - birthYear;

}

function sendEmailNotification(email,message){
    return john1232gmail.com - (email)
}

//Descriptive names 

//Bad - unclear names
let x = 24;
let y = "john"
let z = true;

//Good - descriptive names
let userAge = 36;
let firstName= "john";
let isEmailVerified = true;

//Bad - Too short
let fn = "Alice"
let fn = "Smith"

//Good - Clear and Readable
let firstName = "Alice"
let lastName = "Smith"

//Basic Boolean Usage 
let isLoggedIn = true;
let isover18 = false;
let hasPermission = true;
let isEmailVerified = false;

// Boolean in conditions 
 
let  isStudent = true;
if (isStudent){
    console.log("student discount applied!");
}else {
    console,log("Regular price");
}

//Boolean Expressions
let age = 20;
let isAdult = age >= 18;
console.log(isAdult) 

//Common Boolean Use Cases
//Toggle states

let isMenuOpen = false;
let isDarkMode = true;
let isPlaying = false;

//Truthly and Falsely values
//Falsely values(Evaluate to false)
false
0
"" //(empty string)
null
undefined
NaN

//Truthly values(Evaluate to true)
true
1  //(or any non-zero number)
"hello" //any non-empty string
[] //arrays
{} //objects

// Example
if(0){
    console.log("This wont run"); // 0 is falsy

}

if(1){
    console.log("This will run"); //1 is truthy
}

if("hello"){
    console.log("this will run"); // non empty string is truthy
}

//Dynamically typed
// Example with function
function addNumbers(a,b){
    return a + b ;
}

console.log(addNumbers(5,100)); //15

//TypeScript :Statically Typed
//Example with function
function addNumbers(a:Number,b:number):number{
    return a + b;

}
console.log(addNumbers(5,10)); //15

//javascript - Flexible but potentially problematic
let userAge = 25;
userAge = "twenty-five";//compile error 
userAge = null ; //compile error

function calculateDiscount(age:number): number {
    return age *0.1; //What if age is string
}




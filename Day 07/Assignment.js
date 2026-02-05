//Section 1: Introduction to Function\
//JavaScript Q1. Create a function called printPattern that prints the following pattern:
function printPattern() {
    for (let i = 1;i<=5;i++){
        let pattern= "";
        for(j=1;j<=i;j++)
            pattern += "*";
    } 
 
}
printPattern()

//Q2. Create a function called studentInfo that prints:
function studentInfo() {
    console.log("Name:John Doe");
    console.log("Age:20");
    console.log("Course:JavaScript");
}
studentInfo();

// Section 2: Functions with Arguments
// 1. Create a function called multiplyThree that accepts three numbers as arguments and prints their product
function multiplyThree(a,b,c){
    let multiplication = a*b*c;
    console.log(multiplication);
   }  

multiplyThree(2,3,4);
function multiplyThree(a,b,c){
    let multiplication = a*b*c;
    console.log(multiplication);
   }  
multiplyThree(5,5,2);

//Q2
function calculateDiscount(price,DiscountAmount){
    DiscountAmount = (price*DiscountAmount)/100
    totalprice = price - DiscountAmount
    return totalprice
}
let finalPrice = calculateDiscount(100,20);
console.log("Final price:",finalPrice);

let saleprice = calculateDiscount(500,10);
console.log(saleprice);

//Section 4: Understanding Scope
//Q1. Predict the output of the following code and explain why:
let x = 10;
function test(){
    let x = 20;
    console.log(x)
}
test();
console.log(x);

//Q2
/*function calculate (){
    let result1 = 100;

}
calculate();
console.log(result1)*/

//Section 5: Lexical Scope

function outer (){
    let message = "Hello";
    console.log("outer:",message)

    function Middle (){
        console.log("Middle:",message)
    }
    Middle();
    function inner (){
        console.log("Inner:",message)
    }
    inner()

    
}
outer()

//Q2
/*function parent(){
    let a = 10;
    function child(){
        let b= 20;
        console.log("Child:",a+b);

    }
    child();
    console.log(b);
}
parent();
*/

// /Section 6: Function Expressions
//Q1
const divide = function (a,b){
    return a/b;
}
    console.log(divide(100,5));

//Q2
 function celsiustoFahrenheit (celsius,a,b){
    return (celsius*a/b)+32;
}
let Fahrenheit = celsiustoFahrenheit(25,9,5,13);
console.log(Fahrenheit);

//Section 7: Higher-Order Functions
//Q1
const add = (a,b) => a+b;
const multiply = (a,b) => a*b;

function executeOperation(a,b,operation){
    return operation(a,b);
}
let ExecuteOperation = executeOperation(5,3,add);
console.log(ExecuteOperation);

let ExecuteOperation1 = executeOperation(5,3,multiply);
console.log(ExecuteOperation1);

//Q2
function repeatTask(func,n){
    for(let i=0;i<n;i++)
        func()
}
const sayHello = ()=>
    
console.log("hello!")
repeatTask(sayHello,4)

//Section 8: Methods 
//Q1
const student = {
    name:"Alice",
    marks:[67,84,76,96],
    getAverage(){
       let Average = (this.marks[0]+this.marks[1]+this.marks[2]+this.marks[3])/4;
     //  console.log(Average);
       return Average; 
    }

}
console.log(student.getAverage());

//Q2
const rectangle = {
    length: 10,
    width: 5,
    getArea(){
        let Area = this.length*this.width;
        return Area
    },

getPerimeter(){
    let Perimeter =2*(this.length*this.width);
    return Perimeter;
}
};
console.log("Total Area:",rectangle.getArea());
console.log("Total Perimeter:",getPerimeter());
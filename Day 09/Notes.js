//JavaScript Day 9: Modern Array Methods (Part 1)
//1. The forEach Method
//Example 1: Print all elements
let fruits = ["Apple","Banana","Mango","Orange"];
fruits.forEach((fruit)=>{
    console.log(fruit);
});

//Example 2: Print with index
let colors = ["Red","Green","Blue"];
colors.forEach((color,index)=>{
    console.log(`${index}:${color}`)
});

//Example 3: Calculate sum using external variable
let numbers = [10, 20, 30, 40, 50];
let sum = 0;
numbers.forEach((num) => {
 sum += num;
});
console.log(`Total: ${sum}`); // Total: 150

//Example 4: Add formatted prices
let prices = [99, 149, 299, 499];
prices.forEach((price) => {
 console.log(`₹${price}.00`);
});
// Output:
// ₹99.00
// ₹149.00
// ₹299.00
// ₹499.00

//Example 5: Push to another array
let names = ["alice", "bob", "charlie"];
let upperNames = [];
names.forEach((name) => {
 upperNames.push(name.toUpperCase());
});
console.log(upperNames); // ["ALICE", "BOB", "CHARLIE"];

//Example 6: Print Multiplication table
let numbers1 = [1,2,3,4,5];
numbers1.forEach((num)=>{
    console.log(`9 x ${num} = ${9 *num}`);
});

//Example 7: Working with objects
let students = [
    { name:"Rahul",age:20},
    { name:"Priya",age:22},
    { name:"Arjun",age:19}
];
students.forEach((students)=>{
    console.log(`${students.name} is ${students.age} years old`);
});

//Example 8: Checking conditions
let scores = [85,92,78,45,90];
scores.forEach((scores)=>{
    if(scores >= 80){
        console.log(`${scores} - Excellent!`);
    } else{
        console.log(`${scores}- Keep trying!`);
    }
});

//The Map method
//Example 1: Double all numbers
let numberss = [1,2,3,4,5];
let doubled = numberss.map((num)=>num*2);
console.log(doubled);
console.log(numberss);

//Example 2: Convert to uppercase
let namess = ["alice","bob","charlie"];
let upperNamess = names.map((name)=> name.toUpperCase());
console.log(upperNamess);

//Example 3: Square all numbers
let nums = [2, 3, 4, 5];
let squares = nums.map((num) => num ** 2);
console.log(squares); // [4, 9, 16, 25]

//Example 4: Extract object properties
let studentss = [
 { name: "John", marks: 85 },
 { name: "Sarah", marks: 92 },
 { name: "Mike", marks: 78 }
];
let name = studentss.map((studentss) => studentss.name);
console.log(name); 

//Example 5: Add GST to prices
let pricess = [100,200,150,300];
let priceswithGST = prices.map((pricess)=> pricess*1.18);
console.log(priceswithGST);

//Example 6: Create full names
let firstNames = ["Raj","Priya","Amit"];
let Lastnames = ["Sharma","Rathore","Kumar"];
let fullNames = firstNames.map((firstNames,index)=>{
    return `${firstNames} ${Lastnames[index]}`
});
console.log(fullNames);

//Example 7: Format as currency
let amounts = [100,250,500,1000];
let formatted = amounts.map((amounts) => `₹${amounts}.00`);
console.log(formatted);

//Example 8: Create HTML elements
let items = ["Home","About","Services","Contact"];
let menuItems = items.map((item)=>`<li>${item}</li>`);
console.log(menuItems);

//Example 9: Temperature conversion
let celcius = [0,10,20,30,40];
let fahrenheit = celcius.map((temp) => (temp *9/5) + 32);
console.log(fahrenheit);

//Example 10: Add index to items
let fruitss = ["Apple","Banana","Mango"];
let numberedList = fruitss.map((fruit,index) => `${index + 1},${fruit}`);
console.log(numberedList);

//the filter method
//Example 1
let numbersss = [1,2,3,4,5,6,7,8,9,10];
let evens = numbers.filter((num) => num % 2 === 0);
console.log(evens);

//Example 2
let numberssss = [15,22,31,44,57,60];
let odds = numberssss.filter((num) => num % 2 !== 0);
console.log(odds);

//Example 3
let grades = [45,89,78,34,92,56,67];
let passing = grades.filter((grade) => grade >= 50);
console.log(passing);

//Example 4: Filter by string length
let words = ["hi","hello","bye","goodbye","hey"];
let longWords = words.filter((word) => word.length>3);
console.log(longWords);

//Example 5: Get adults only
let people = [
 { name: "John", age: 17 },
 { name: "Sarah", age: 22 },
 { name: "Mike", age: 15 },
 { name: "Emma", age: 25 },
 { name: "Tom", age: 16 }
];
let adults = people.filter((person) => person.age >= 18);
console.log(adults);
// [{ name: "Sarah", age: 22 }, { name: "Emma", age: 25 }]

//Example 6: Get names starting with 'A'
let namesss = ["Alice", "Bob", "Andrew", "Charlie", "Amanda"];
let aNames = namesss.filter((name) => name[0] === "A");
console.log(aNames); // ["Alice", "Andrew", "Amanda"]

//Example 7: Filter affordable items
let products = [
 { name: "Laptop", price: 50000 },
 { name: "Mouse", price: 500 },
 { name: "Keyboard", price: 1500 },
 { name: "Monitor", price: 15000 }
];
let affordable = products.filter((product) => product.price <= 2000);
console.log(affordable);

//Example 8: Remove specific items
let cart = ["apple", "banana", "apple", "mango", "apple", "orange"];
let withoutApples = cart.filter((item) => item !== "apple");
console.log(withoutApples); // ["banana", "mango", "orange"]

//Example 9: Get positive numbers
let number1s = [5, -3, 8, -1, 0, 12, -7, 4];
let positives = number1s.filter((num) => num > 0);
console.log(positives); // [5, 8, 12, 4]

//Example 10: Get completed tasks
let tasks = [
 { task: "Buy milk", done: true },
 { task: "Clean room", done: false },
 { task: "Study", done: true },
 { task: "Exercise", done: false }
];
let completed = tasks.filter((item) => item.done === true);
console.log(completed);

//4. some and every Methods
//4.1 The every Method
//Example 1: Check if all are adults
let ages = [20, 25, 18, 30, 22];
let allAdults = ages.every((age) => age >= 18);
console.log(allAdults); // true

//Example 2: Check if all failed
let ages1 = [20, 25, 17, 30, 22];
let AllAdults = ages1.every((age) => age >= 18);
console.log(AllAdults); // false (17 < 18)

//Example 3: Check if all numbers are positive
let number2s = [5, 10, 15, 20];
let allPositive = number2s.every((num) => num > 0);
console.log(allPositive); // true

//Example 4: Check if all students passed
let marks = [78, 85, 92, 67, 89];
let allPassed = marks.every((mark) => mark >= 50);
console.log(allPassed); // true

//Example 5: Check if all products are in stock
let products1 = [
    {name: "Laptop",inStock: true},
    {name: "Mouse",inStock: true},
    {name: "Keyboard",inStock: true}

];
let allAvailable = products.every((product)=> product.inStock === true);
console.log(allAvailable);

//4.2 The some Method
//Example 1: Check if any teenager exists
let ages2 = [20,25,17,30,22];
let hasTeenager = ages.some((age) => age < 18);
console.log(hasTeenager);

//Example 2: Check if any negative number
let numbers3 = [5,10,-3,20,15];
let hasNegative = numbers.some((num) => num < 0);
console.log(hasNegative);

//Example 3: Check if any student failed
let markss = [78, 85, 92, 45, 89];
let anyoneFailed = markss.some((mark) => mark < 50);
console.log(anyoneFailed); 

//Example 4: Check if any product is cheap
//let price2= [1500, 2000, 450, 3000];
//let hasCheapItem = prices2.some((price) => price < 500);
//console.log(hasCheapItem);

//Example 5: Check if any task is incomplete
let taskss = [
 { task: "Buy milk", done: true },
 { task: "Clean room", done: false },
 { task: "Study", done: true }
];
let hasIncomplete = taskss.some((item) => item.done === false);
console.log(hasIncomplete);

//4.3 Comparing some and every
//Example 1: Age checking
let agess = [20, 25, 18, 30, 22];
// every - ALL must be adults
let allAdults1 = agess.every((age) => age >= 18);
console.log(allAdults1); // true
// some - AT LEAST ONE must be adult
let someAdults1 = agess.some((age) => age >= 18);
console.log(someAdults1); // true

//Example 2: With one failing case
let ages7 = [20, 25, 15, 30, 22];
// every - ALL must be adults (fails because of 15)
let allAdults2 = ages7.every((age) => age >= 18);
console.log(allAdults2); // false
// some - // some - AATT LEAST LEAST ONE must be adult (passes because others ar ONE must be adult (passes because others are adults) e adults)
let someAdults = ages.some((age) => age >= 18);
console.log(someAdults); // true

//Example 3: Numbers check
let numberS = [2, 4, 6, 8, 10];
// every - ALL must be even
let allEven = numberS.every((num) => num % 2 === 0);
console.log(allEven); // true
// some - AT LEAST ONE must be even
let someEven = numberS.some((num) => num % 2 === 0);
console.log(someEven); // true

//Example 4: Empty cart scenario
let prices_ = [150, 200, 300];
// every - ALL must be affordable
let allAffordable = prices_.every((price) => price <= 100);
console.log(allAffordable); // false
// some - // some - AATT LEAST LEAST ONE must be affor ONE must be affordable dable
let someAffordable = prices_.some((price) => price <= 100);
console.log(someAffordable); // false

//Practice Problems
//Q1
let cities = ["Hyderabad","Benguluru","Chennai","Noida","Gurugram"];
cities.forEach(element => {
    console.log(`I want to visit: ${cities}`)
});

//Q2
let number5 = [10,20,30,40,50];
let newNumbers = number5.map((num)=> num + 500);
console.log(newNumbers);

//Q3
let Numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
let newNums = Numbers.filter((num) => num % 3 === 0);
console.log(newNums);

//Q4
const studenT = [
    {name: "Farhan",Marks: 89},
    {name: "Farooq",Marks: 78},
    {name: "Razzak",Marks: 63},
    {name: "Dawood",Marks: 79},
    {name: "Adnan",Marks: 64}
]
let Grades = studenT.map((num)=> num)

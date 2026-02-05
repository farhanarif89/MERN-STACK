//Nested for loops
//Example 1: Basic Pattern
/*for (let i = 0; i < teams.length; i++) {
 console.log(`Team ${i + 1}:`);
 for (let j = 0; j < teams[i].length; j++) {
 console.log(` - ${teams[i][j]}`);
 }
}
*/
//Example 2:Multiplication Table
for (let i = 1; i <= 5; i++) {
 for (let j = 1; j <= 5; j++) {
 console.log(`${i} × ${j} = ${i * j}`);
 }
}

//Example 3: Star Pattern - Right Triangle
for (let i = 1; i <= 5; i++) {
 let row = "";
 for (let j = 1; j <= i; j++) {
 row += "* ";
 }
 console.log(row);
}

//Example 4: Number Grid
for (let row = 1; row <= 4; row++) {
 let line = "";
 for (let col = 1; col <= 4; col++) {
 line += col + " ";
 }
 console.log(line);
}

//Example 5: Square Pattern
let size = 5;
for (let i = 1; i <= size; i++) {
 let row = "";
 for (let j = 1; j <= size; j++) {
 row += "# ";
 }
 console.log(row);
}

//for loops with nested arrays
let matrix = [
 [1, 2, 3],
 [4, 5, 6],
 [7, 8, 9]
];
for (let i = 0; i < matrix.length; i++) {
 for (let j = 0; j < matrix[i].length; j++) {
 console.log(matrix[i][j]);
 }
}

//Example 2: Teams and Players
let teams = [
 ["Alice", "Bob"],
 ["Charlie", "David"],
 ["Eve", "Frank"]
];
for (let i = 0; i < teams.length; i++) {
 console.log(`Team ${i + 1}:`);
 for (let j = 0; j < teams[i].length; j++) {
 console.log(` - ${teams[i][j]}`);
 }
}

//Example 3: Student Grades
let grades = [
    [85,90,78],
    [92,88,95],
    [76,82,80]
];

for (let i=0;i<grades.length;i++){
    let sum =0;
    for (let j=0;j<grades[i].length;j++){
        sum += grades[i][j];
    }
    let average = sum/grades[i].length;
    console.log(`Student ${i+1} average:${average.toFixed(2)}`);
}

//Example 4: Sum All elements
let numbers = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

let total = 0;
for (let i = 0;i<numbers.length;i++){
    for (let j = 0;j<numbers[i].length;j++){
    total += numbers[i][j];
    }
}console.log(`Total sum: ${total}`);

//Example 5: Find Element in 2D Array
let data= [
    [10,20,30],
    [40,50,60],
    [70,80,90]
];

let searchFor = 50;
let found = false;
for(let i = 0;i<data.length;i++){
    for(let j=0;j<data[i].length;j++){
        if(data[i][j] === searchFor){
            console.log(`Found ${searchFor} at [${i}][${j}]`);
            found=true;
            break;
        }
    }
}

//Example 1: Basic Nested for...of
let groups = [
 ["A", "B", "C"],
 ["D", "E"],
 ["F", "G", "H", "I"]
];
for (let group of groups) {
 for (let item of group) {
 console.log(item);
 }
}

//Example 2: Departments and Employees
let company = [
 ["Alice", "Bob", "Charlie"],
 ["David", "Eve"],
 ["Frank", "Grace"]
];
for (let department of company) {
 for (let employee of department) {
 console.log(employee);
 }
}
//Example 3: Count Total Items
let inventory = [
 [10, 20, 15],
 [5, 8],
 [30, 12, 25, 18]
];
let totalItems = 0;
for (let shelf of inventory) {
 for (let count of shelf) {
 totalItems += count;
 }
}
console.log(`Total items: ${totalItems}`);

//Example 4: Flatten Nested Array
let nested = [
 [1, 2, 3],
 [4, 5],
 [6, 7, 8, 9]
];
let flat = [];
for (let subArray of nested) {
 for (let element of subArray) {
 flat.push(element);
 }
}
console.log(flat);

//Example 5: Words in Sentences
let paragraphs = [
 ["Hello", "world"],
 ["JavaScript", "is", "awesome"],
 ["Loops", "are", "powerful"]
];
for (let sentence of paragraphs) {
 let line = "";
 for (let word of sentence) {
 line += word + " ";
 }
 console.log(line.trim());
}

//Example 1: Print All Values
let matrixx = [
 [1, 2, 3],
 [4, 5, 6],
 [7, 8, 9]
];
for (let row of matrixx) {
 for (let value of row) {
 console.log(value);
 }
}

//Example 2: Shopping Lists
let shoppingLists = [
 ["milk", "bread", "eggs"],
 ["apple", "banana"],
 ["chicken", "rice", "beans", "salad"]
];
let listNumber = 1;
for (let list of shoppingLists) {
 console.log(`List ${listNumber}:`);
 for (let item of list) {
 console.log(` - ${item}`);
 }
 listNumber++;
}

//Example 3: Temperature Data
let weeklyTemps = [
 [72, 75, 78], // Week 1
 [68, 70, 73, 76], // Week 2
 [80, 82] // Week 3
];
for (let week of weeklyTemps) {
 let sum = 0;
 for (let temp of week) {
 sum += temp;
 }
 let avg = sum / week.length;
 console.log(`Average: ${avg.toFixed(1)}°F`);
}

//Example 4: Find Maximum in 2D Array
let scores = [
 [78, 92, 85],
 [88, 95, 79],
 [90, 87, 93]
];
let max = scores[0][0];
for (let row of scores) {
 for (let score of row) {
 if (score > max) {
 max = score;
 }
 }
}
console.log(`Highest score: ${max}`);

//Example 5: Courses and Topics
let courses = [
 ["HTML", "CSS", "JavaScript"],
 ["Python", "Django"],
 ["React", "Node.js", "MongoDB", "Express"]
];
console.log("Available Courses:");
for (let course of courses) {
 let topics = "";
 for (let topic of course) {
 topics += topic + ", ";
 }
 console.log(topics.slice(0, --2)); // Remove last comma
}

//Comparison: for vs for...of with Nested Arrays
//Using for Loop (with indices)
let data1 = [
 [10, 20],
 [30, 40, 50]
];
for (let i = 0; i < data1.length; i++) {
 for (let j = 0; j < data1[i].length; j++) {
 console.log(`data[${i}][${j}] = ${data1[i][j]}`);
 }
}


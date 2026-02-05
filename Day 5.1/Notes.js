//Nested for loops
//Example 1: Basic Pattern
for (let i = 0; i < teams.length; i++) {
 console.log(`Team ${i + 1}:`);
 for (let j = 0; j < teams[i].length; j++) {
 console.log(` - ${teams[i][j]}`);
 }
}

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
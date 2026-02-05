//Part A: for Loop Basics
//problem 1: Print Numbers
for (let i = 1;i <= 10; i++){
    console.log(i);
}

//problem 2: Print Even Numbers
for (let i = 2;i <= 20; i = i + 2){
    console.log(i)
}

//problem 3: Countdown
for (let i = 10;i >= 1;i--){
    console.log(i);
    }
    console.log("Blast off!");

//Problem 4: Multiplication Table
for (i = 1; i <= 10; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}

//Problem 5: sum of first N Numbers
let sum = 0;
for (let i=1; i<=20; i++){
 sum +=i;
}
console.log("sum:", sum);


//Part B: Nested Loops
//Problem 6: Number Grid

for (let i = 0; i < 4; i++) {       // Outer loop for rows
    let row = "";
    for (let j = 1; j <= 1; j++) {  // Inner loop for columns
        row += j + " ";
    }
    console.log(row);
}

for (i=1;i<=5;i++){
    let pattern = " ";
    for(j=1;j<=i;j++){
        pattern += "*"
    }
    console.log(pattern);
}

let k = 1;
while(k<=5){
    console.log(k)
    k++;
}

//Problem 9:while loop-Sum until target
let sum1 = 0;
let num = 1;
while (sum1 < 50) {
 sum1 += num;
 console.log(`Added ${num}, sum is now ${sum1}`);
 num++;
}
console.log(`Final sum: ${sum1}`);

//problem 10: do while loop
//problem 11:using break
for (i=1;i<=100;i++){
 if (i % 3 === 0 && i % 5 ===0){
    console.log("First number divisible by both 3 and 5:",i)
     break;
    }
 }

 //Problem 11: Using break
for (let i = 1;i <=100;i++){
    if (i%3 === 0 && i%5 ===0){
        console.log(`First number divisible by both 3 and 5: ${i}`)
        break;
    }
}

//Problem 12: using continue
for (let i = 1;i<=10;i++){
    if (i===3 || i === 6 || i === 9){
        continue;
    }
    console.log(i)
}

//Problem 13:Iterating over arrays
let cities = ["Mumbai","Delhi", "Bangalore", "Chennai", "Kolkata"];
for(let i = 0;i<cities.length;i++){
    console.log(`${i}: ${cities[i]}`);
}

//Problem 14:Sum of Array
let numberss = [10,25,30, 45, 20];
let summ=0;

for(let i=0;i<numberss.length;i++){
    summ += numberss[i];

}console.log(`sum: ${i}`)

 //Problem 15: find maximum array
 let scores = [78, 92, 85, 99, 88, 76];
 let max = scores[0];
 for(let i =1;i<scores.length;i++){
    if(scores[i]>max){
        max=scores[i];

    }
 }
console.log(`Maximum score:${max}`)

//Problem 16:Nested Array Iteration
let teams = [
 ["Alice", "Bob"],
 ["Charlie", "David"],
 ["Eve", "Frank"]
];


for (let i = 0; i < teams.length; i++) {
 console.log(` ${i }`);
 for (let j = 0; j < teams[i].length; j++) {
 console.log(` ${teams[i][j]}`);
 }
}


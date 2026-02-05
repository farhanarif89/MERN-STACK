//4.1: Advanced Array methods
//section 1: Array slice() method
//problem 1
let numbers1 = [10, 20, 30 ,40, 50,60,70];
let sliced1 = numbers1.slice(2,5);
let sliced2 = numbers1.slice(4);
console.log(sliced1); // [30,40,50]
console.log(sliced2);//[50,60,70]
console.log(numbers1);//[10, 20, 30 ,40, 50,60,70]

//problem 2
let songs = ["Song1", "Song2", "Song3", "Song4", "Song5", "Song6"];
let morningPlaylist = songs.slice(0,3);
let eveningPlaylist = songs.slice(4);
let nightPlaylist = songs.slice(-5);
console.log(morningPlaylist);
console.log(eveningPlaylist);
console.log(nightPlaylist);

//section 2: Advance splice usage 
//problem 3
let colors3 = ["red", "green", "blue", "yellow", "purple", "orange"];
let colorspliced = colors3.splice(2,2);
let removed = colorspliced;
console.log(colorspliced);
console.log(colors3);

//problem 4: 
let number = [1, 2, 3, 7, 8, 9];
number.splice(3,0,4,5,6);
console.log(number); //[1,2,3,4,5,6,7,8,9]

//section 3: Sort method
// problem 5
let fruits =  ["banana", "apple", "mango", "cherry", "orange"] ;
fruits.sort();
console.log(fruits);

let num = [5,10,100,25];
num.sort();
console.log(num);

//problem6
let scores = [78,92,85,88,95,73];
scores.sort((a,b)=>a-b)
console.log(scores);
scores.sort((a,b)=>b-a);
console.log(scores);

//array join method
//problem 7
let words = ["JavaScript","is","awesome"];
let sentence = words.join(" ");
console.log(sentence)
let sentence1 = words.join("-")
console.log(sentence1);
let sentence2 = words.join("");
console.log(sentence2);

//problem 8
let dateArray = ["2024","12","25"];
let newDate = dateArray.join("/");
console.log(newDate);
let newDate1 = dateArray.join("-");
console.log(newDate1);

let time = ["14","30","00"];
let corretTime = time.join(":");
console.log(corretTime);

//section 5: Array to Strings
//problem 9
let numbers = [1,2,3,4,5];
let str = numbers.toString()
console.log(str);
console.log(typeof str);

//problem 10 
let grid = [[1,2],[3,4],[5,6]];
let str1 = grid.toString();
console.log(str1)
let joindstr = grid.join(" ");
console.log(joindstr);

//section : Array() construtor
//problem 11
let newArray = [];
console.log(newArray.length);
let newArray5 = [1,2,3,4,5];
console.log(newArray5.length);
let newArray102030 = [10,20,30];
console.log(newArray102030.length);

//problem 12
let arr1 = new Array(4);
arr1[0] = "a";
arr1[1] = "b";
arr1[2] = "c";
arr1[3] = "d";

console.log(arr1);

let arr2 = ["a",'b',"c","d"];
console.log(arr2);

//secction 7: Array.isArray method
//Problem 13
let arr01 = [1,2,3];
console.log(Array.isArray(arr01));

let arr02 = "hello"
console.log(Array.isArray(arr02));

let arr03 = 123;
console.log(Array.isArray(arr03));

let arr04 = {name :"Jphn"}
console.log(Array.isArray(arr04));

//problem 14
let data = [1,2,3];
console.log(Array.isArray(data));
if (Array.isArray(data)){
    console.log("It's an array with " + data.length + " elements");

}else {
    console.log("Not an array");

}// output : It's an array with 3 elemnts
let data1 = "hello";
console.log(Array.isArray(data1));
if (Array.isArray(data1)){
    console.log("It's an array with " + data1.length + " elements");

}else {
    console.log("Not an array");

}// Not an Array

//Section 8: Multi-dimensional Arrays-Part1
//problem 15
let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

console.log(matrix[0,2]);
console.log(matrix[2,0]);
console.log(matrix[1,1]);
console.log(matrix[1,1]=50);
console.log(matrix);

//problem 16
let seats = [
    ["Alice","Bob","Charlie"],
    ["David","Eve","Frank"]
];

console.log(seats[0][1]);
console.log(seats[1][2]);
(seats[0][0]="Frank");
console.log(seats);
seats[1][2]="Alice";
console.log(seats);

//section 9: Multi dimensional Arrays - part 2
//problem 17
let grades = [
    ["John",85,90,88],
    ["Sarah",92,88,95],
    ["Mike",78,85,80]
];
console.log(grades[0][2]);
console.log(grades[1][0]);
console.log(grades[2][1]+grades[2][2]+grades[2][3]);

//problem 18
let game = [
    ["X","O","X"],
    ["O","X","O"],
    ["O","X","X"]
];
console.log(game[0][0]);
console.log(game[1][1]);
(game[2][2]="O");
console.log(game);
console.log(game[0]);
console.log(game[1]);
console.log(game[2]);

//section 10 : Array Length Property
//problem 19
let items = [10,20,30,40,50];
console.log(items.length)
items.length=3;
console.log(items.length);
console.log(items[4]);

//problem 20
let numberss = [1,2,3];
console.log(numberss[10]=99);
console.log(numberss);
console.log(numberss[5]);

//section 11: Combining Multiple Arrays
//problem 21
let wordss = ["hello","WORLD","JavaScript"];
let cleaned = [];
cleaned.push(wordss[0].trim().toLowerCase());
cleaned.push(wordss[1].trim().toLowerCase());
cleaned.push(wordss[2].trim().toLowerCase());
cleaned.sort();
let result = cleaned.join(" ");
console.log(result);

//problem 22
let morningTasks = ["Excercise","Breakfast","Study"];
let eveningTasks = ["Dinner","Reading","Sleep"];

let combined = morningTasks.concat(eveningTasks);
let newTask = combined.splice(3,0,"Lunch");
combined.sort();
console.log(combined);

//section 12: Array copying vs References
//problem 23
let original = [1,2,3,4,5];
let original1 = original;
let copy = original.slice();
original1[0]= 99;
copy[0] = 88;
console.log(original);
console.log(original1);
console.log(copy);

//problem 24
let colors = ["red","green","blue"];
let palette1 = colors;
let palette2 = colors;
palette1.push("yellow");
console.log(colors);
console.log(palette1);
console.log(palette2);
//because two variables are pointing towards same refernce address of colors

//section 13: Array manipulation patterns
let number1 = [10,20,30,40,50];
number1.shift(0);
console.log(number1);
number1.push("10");
console.log(number1);
number1.shift(1);
console.log(number1);
number1.push("20")
console.log(number1);
number1.shift(2);
console.log(number1);
number1.push("30")
console.log(number1);
number1.shift(3);
console.log(number1);
number1.push("40")
console.log(number1);
number1.shift(4);
console.log(number1);
number1.push("50")
console.log(number1);

//problem 26
let itemss = ["apple","banana","cherry","date","banana"];
let index = itemss.indexOf("banana");
console.log(index);
itemss.slice(1);
console.log(itemss);
itemss.includes("banana");

//section 14: Working with array methods safelu\y
//problem 27
let arrdata = [5,1,15,20,25];
console.log(arrdata);
let index1 = 7;
if (index1<data.length){
    console.log(arrdata);
}else{
    console.log("Index out of bounds");
}
let index2 = 2;
if(index2<data.length){
    console.log(arrdata);
}else{
    console.log("Index out of bounds")
};

//problem 28
let input = ["hello"];
if(Array.isArray(input) && input>data.length);{
    console.log(input[0]);
};  //1


//Section 15: Practical Array Applications
//problem 29
let cart = [];
cart.push("laptop","Mouse","Keyboard");
console.log(cart);
console.log(cart.pop());
console.log(cart.join("."));

//problem 30
let highScores = [150,200,180,220,190];
highScores.sort((a,b) => b - a);
console.log(highScores[0]);
console.log("Top 3:",highScores.slice(0,3)) ;

// Section 16: Complex Multi-Step Problems
// Question 1: You have a list of test scores: allScores = [85, 92, 78, 95, 88, 73, 90] . Then:
// Create a copy of the array using slice()
// Sort the copy in ascending order
// Remove the lowest score (first element after sorting)
// Remove the highest score (last element)
// Calculate and print the average of the remaining scores


let allScores = [85, 92, 78, 95, 88, 73, 90];
copy = allScores.slice()
console.log(copy);
copy.sort((a, b) => {
    return a - b
}
)
console.log(copy);

// Question 2: Create a task management system:
// Start with tasks = ["Task1", "Task2", "Task3", "Task4"]
// Move the first task to the end (simulate completing and re-adding)
// Insert "Task2.5" between "Task2" and "Task3" using splice()
// Remove "Task3" from the list
// Print the final task list with numbered format: "1. Task2" etc. using a counter

let tasks = ["Task1", "Task2", "Task3", "Task4"];
let firstTask = tasks.shift()
let moveToEnd = tasks.push(firstTask)
console.log(firstTask);
console.log(tasks);
// Insert "Task2.5" between "Task2" and "Task3" using splice()
tasks.splice(1, 0, "Task2.5")
console.log(tasks);
(tasks.splice(2, 1));
console.log(tasks);
let finalTask = tasks
// Print the final task list with numbered format: "1. Task2" etc. using a counter
for (i = 0; i < finalTask.length; i++) {
    console.log(`${i + 1}. ${finalTask[i]}`);
}


// Section 17: Array Edge Cases
// Question 1: Create an array numbers = [1, 10, 2, 20, 3, 30] . Then:
// Sort it without a compare function and print the result
// Now sort it with sort((a, b) => a - b) and print the result
// Explain in a comment why the results are different

numbers = [1, 10, 2, 20, 3, 30];

numbers.sort()
console.log(numbers);
numbers.sort((a, b) => {
    return a - b
}
)
console.log(numbers);
//without compare function sort does'nt work because it accepts a string and sort it lexicographically but with compare function it sorts numerically

// Question 2: Create an array with sparse elements: sparse = [1, , , 4, , 6] . Then:
// Print the length of the array
// Try to access index 2 and print the result
// Use push() to add 7 to the end
// Print the entire array and its new length

let sparse = [1, , , 4, , 6];
console.log(sparse.length);
console.log(sparse[2]);
sparse.push(7)
console.log(sparse, sparse.length);



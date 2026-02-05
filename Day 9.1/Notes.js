//JavaScript Day 9.2: Advanced Array Methods & ES6 Features
//1. The reduce Method

//Example 1: Sum of all numbers
let numbers = [1,2,3,4,5];
let sum = numbers.reduce((total,num)=>{
    return total+num;
});
console.log(sum);

//Example 2:  Product of all numbers
let numbers1 = [2,3,4,5];
let product = numbers1.reduce((result, num)=>result*num,1);
console.log(product);

//Example 3: Calculate total price
let cart = [
    {item:"Shirt", price:500},
    {item:"Shoes",price:1200},
    {item:"Hat",price:300}
];
let total = cart.reduce((sum,product)=>sum+product.price,0);
console.log(total);

//Example 4: Count occurrences
let fruits = ["apple","banana","apple","mango","apple","banana"];
let count = fruits.reduce((counter,fruit)=>{
    counter[fruit]=(counter[fruit]||0)+1;
    return counter;
},{});
console.log(count);

//Example 5: Flatten nested arrays
let nested = [[1,2],[3,4],[5,6]];
let flat = nested.reduce((acc,arr)=>acc.concat(arr),[]);
console.log(flat);

//Example 6: Find longest word
let words = ["hi","hello","hey","goodbye"];
let longest = words.reduce((longest, word)=>{
 return words.length>longest.length ? word:longest;
});
console.log(longest);

//Example 7: Group by category
let items = [
    {name:"Apple",type:"fruit"},
    {name:"Carrot",type:"vegetable"},
    {name:"Banana",type:"fruit"},
    {name:"Potato",type:"vegetable"}
];
let grouped = items.reduce((result,item)=>{
    if(!result[item.type]){
        result[item.type] = [];
    }
    result[item.type].push(item.name);
    return result;
},{});
console.log(grouped);

//Example 8: Calculate average
let scores = [85, 90, 78, 92, 88];
let sum1 = scores.reduce((total,score)=> total+score,0);
let average = sum1/scores.length;
console.log(average);


//2. Finding Maximum in Array
//Example 1: Find maximum number
let numbers2 = [45,78,23,89,34,12];
let max = numbers2.reduce((maximum,num)=> {
    return num> maximum ?num:maximum;
});
console.log(max);

//Example 2: Find maximum with initial value
let numbers3 = [45,78,23,89,34];
let max1 = numbers3.reduce((maximum,num)=> {
    return num> maximum ?num:maximum;
});
console.log(max1);

//Example 3: Find minimum number
let numbers4= [45,78,23,89,34,12];
let max2 = numbers4.reduce((maximum,num)=> {
    return num<maximum ?num:maximum;
});
console.log(max2);

//Example 4: Find highest price
let products = [
    {name:"Laptop",price:50000},
    {name:"Mouse",price:500},
    {name:"Monitor",price:15000},
];
let maxPrice = products.reduce((max,product)=>{
    return product.price>max?product.price:max;
},0);
console.log(max,product);

//Example 5: Find student with highest marks
let students = [
    {name:"Rahul",marks:85},
    {name:"Priya",marks:92},
    {name:"Arjun",marks:78},
];
let topper = students.reduce((highest, student)=>{
    return student.marks>highest.marks?student:highest;
});
console.log(topper);

//3. Default Parameters
//Example 1: Simple greeting
function greet(name = "Guest"){
    console.log(`Hello,${name}!`);
}
greet("Alice");
greet();

//Example 2: Calculate with tax
function calculateTotal(price,taxRate = 0.18){
    return price+(price*taxRate);

}
console.log(calculateTotal(1000));
console.log(calculateTotal(1000,0.10));

//Example 3: Multiple defaults
function createUser(name, age=18,country="India"){
    return {name,age,country};
}
console.log(createUser("Raj"));
console.log(createUser("Priya",25));
console.log(createUser("Turn",30,"USA"));

//Example 4: Power function
function power(base,exponent){
    return base**exponent;
}
console.log(power(5,1));
console.log(power(5,3))
console.log(power(2,4));

//Example 5: Calculate discount
function applyDiscount(price,discount=10){
    return price-(price*discount/100);
}
console.log(applyDiscount(1000));
console.log(applyDiscount(1000,20));

//Example 6: Array slice with defaults
function getElements(arr,start=0,end=arr.length){
    return arr.slice(start,end);

}
let numbers5 = [1,2,3,4,5];
console.log(getElements(numbers));
console.log(getElements(numbers,2));
console.log(getElements(numbers,1,3));

//Example 7: Using expressions as defaults
function multiple(a,b=a*2){
    return a*b;
}
console.log(multiple(5));
console.log(multiple(5,3));


//4. Spread Operator (... )
//5. Spread with Array Literals
//Example 1: Copy an array
let original = [1,2,3,4];
let copy = [...original];
console.log(copy);
copy.push(5);
console.log(original);
console.log(copy);

//Example 2: Merge two arrays
let arr1 = [1,2,3];
let arr2 = [4,5,6];
let merged = [...arr1,...arr2];
console.log(merged);

//Example 3: Add elements while copying
let numbers6 = [2,3,4];
let expanded = [1,...numbers,5,6];
console.log(expanded);


//Example 4: Combine multiple arrays
let fruits1 = ["apple","banana"];
let vegetable = ["carrot","potato"];
let dairy = ["milk","cheese"];
let groceries = [...fruits1,...vegetable,...dairy];
console.log(groceries);

//Example 5: Spread string into array
let word = "Hello";
let letters = [...word];
console.log(letters);

//Example 6: Insert in middle

let start = [1,2];
let end = [5,6];
let middle = [3,4];
let complete = [...start,...middle,...end];
console.log(complete);

//Example 7: Pass array elements as function arguments
function sum2(a,b,c){
    return a+b+c;
}
let numbers7 = [1,2,3];
console.log(sum2(...numbers7));

//Example 8: Find max in array
let numbers8 = [45,78,23,89,34];
let max3 = Math.max(...numbers8);
console.log(max3);

//6. Spread with Object Literals
//Example 1: Copy an object
let original1 = {name:"John",age:25};
let copy1 = {...original1};
console.log(copy1);

copy.age=30;
console.log(original1);
console.log(copy1);

//Example 2: Add new properties
let user = {name:"Alice", age:22};
let updateUser = {...user,city:"mumbai"};
console.log(updateUser);

//Example 3: Override properties
let user1 = {
    name:"Tony stark",
    email:"tony@stark.com",
    age:45
};
let updateUser1 = {
    ...user1,
    email:"ironman@stark,com",
    city:"New York"
};
console.log(updateUser);

//Example 4: Merge multiple objects
let personal = {name:"Rahul",age:25};
let contact = {email:"rahul@email",phone:"9876543210"};
let address = {city:"Delhi",country:"India"};
let complete1 = {...personal,...contact,...address};
console.log(complete1);


//Example 5: Update nested object (shallow copy issue)
let user2 = {
    name:"John",
    address: {city:"Mumbai",pin:400001}
};
let updated = {...user,name:"Johnny"};
console.log(updated);

//Example 6: Add computed properties
let product1 = {name:"Laptop",price:50000};
let withTax = {
    ...product1,
    tax:product1.price*0.18,
    total: product1.price*1.18,
};
console.log(withTax);


//7. Rest Operator (... )
//Example 1: Collect all arguments
function sum3(...numbers){
    return numbers.reduce((total,num)=>total+num,0);
}
console.log(sum3(1,2,3));
console.log(sum3(5,10,15,20));
console.log(sum3(100,200,300,400));

//Example 2: First and rest
function announce(winner,...other){
    console.log(`Winner:${winner}`);
    console.log(`Runner-up:${other.join(",")}`);
}
announce("Alice","Bob","Charlie","David");

//Example 3: Multiple fixed parameters + rest
function createTeam(captain,viceCaptain,...players){
    return{
        captain,
        viceCaptain,
        players
    };
} 
let team =createTeam("virat","Rohit","Dhoni","Hardik","Bumrah");
console.log(team);


//Example 4: Calculate average
function average1(...numbers){
    let sum = numbers.reduce((total,num)=> total+num,0);
    return sum/numbers.length;
}
console.log(average1(10,20,30,));
console.log(average1(85,90,78,92));

//Example 5: Filter a{nd collect
function getEvent(...numbers){
    return numbers.filter(num=>num%2===0);
}
console.log(getEvent(1,2,3,4,5,6,7,8));

//Example 6: Multiply all by a factor
function multiplyAll(factor,...numbers){
    return numbers.map(num=>num*factor);
}
console.log(multiplyAll(2,1,2,3,4));
console.log(multiplyAll(10,5,6,7));


//Example 7: Combine first, last, and middle
function describePodium(first,second,...other){
    console.log(`Gold:${first}`);
    console.log(`silver:${second}`);
    console.log(`Others:${other.join(",")}`);
}
describePodium("India","Australia","England","Pakistan","SouthAfrica");


//8. Spread vs Rest Comparison
//Visual Example
//Spread
let arr = [1,2,3];
console.log(...arr);

//REST
function collect(...items) {
    console.log(items);
}
collect(1,2,3);


//9. Array Destructuring
//Example 1: Basic destructuring
let colors = ["Red","Green","Blue"];
let[first,second,third]= colors;
console.log(first);
console.log(second);
console.log(third);


//Example 2: Partial destructuring
let numbers9 = [1,2,3,4,5];
let [first1,second1] = numbers9;
console.log(first1);
console.log(second1);

//Example 3: Skip elements
let numberss = [10,20,30,40,50];
let [first2,third2,fifth]=numberss;
console.log(first2);
console.log(third2);
console.log(fifth);

//Example 4: Swap variables
let a = 5;
let b = 10;
[a,b]=[b,a];
console.log(a);
console.log(b);

//Example 5: With default values
let [a1=1,b1=2,c=3] = [10,20];
console.log(a1);
console.log(b1);
console.log(c);

//Example 6: Rest in destructuring
let numberss1 = [1,2,3,4,5];
let[first3,second3,...rest]=numberss1;
console.log(first3);
console.log(second3);
console.log(rest);

//Example 7: Nested array destructuring
let data = [1,[2,3],4];
let[a2,[b2,c2],d] =data;
console.log(a2);
console.log(b2);
console.log(c2);
console.log(d);


//Example 8: Function return destructuring
function getScorers(){
    return[95,87,92];
}
let [highest,middle1,lowest] = getScorers();
console.log(highest);
console.log(middle1);
console.log(lowest);

//10. Object Destructuring
//Example 1: Basic object destructuring
let student = {
    name:"Rahul",
    age:20,
    grade:"A"
};
let{name,age,grade} = student;
console.log(name);
console.log(age);
console.log(grade);


//Example 2: Order doesn't matter
let user3 = {name1:"Alice",age2:25, city:"Mumbai"};
let {city,name1, age2} = user;
console.log(name1);
console.log(age);
console.log(city);

//Example 3: Renaming variables
let user4 = {
    username:"Karan123",
    email:"karan@email.com"
};
let {username:id,email:mail}=user4;
console.log(id);
console.log(mail);

//Example 4: Default values
let settings = {theme:"dark"};
let {theme,languages = "English",notification = true} = settings;
console.log(theme);
console.log(languages);
console.log(notification);

//Example 5: Renaming + Default values
let product2 = {name:"laptop", price:50000 };
let {name:productName,price,discount=0} = product2;
console.log(productName);
console.log(price);
console.log(discount);


//Example 6: Nested object destructuring
let person = {
    name:"John",
    address:{
        city:"Mumbai",
        pin:400001,
        country: "India"
    }
};
let {name2,address:{city1,pin}} = person;
console.log(name2);
console.log(city1);
console.log(pin);

//Example 7: Function parameter destructuring
function displayUser({name,age,city = "Unknown"}){
    console.log(`${name} is ${age} years old and lives in ${city}`);
}
displayUser({name:"priya",age:22,city:"Delhi"});
displayUser({name:"Tom",age:25});


//Example 8: Rest with object destructuring
let user5 = {
    name:"Alice",
    age:25,
    email: "alice@exmail.com",
    phone:"9876543210",
    city:"Mumbai"
};
let {name3,age1,...otherDetails} = user
console.log(name3);
console.log(age1);
console.log(otherDetails);

//Example 9: Destructuring in loops
let studentss2 = [
    {name:"Rahul",marks:85},
    {name:"Priya",marks:92},
    {name:"Arjun",marks:78},
];
studentss2.forEach(({name,marks})=> {
    console.log(`${name} scored${marks}`);
});


//Example 10: API response destructuring
let apiResponse = {
    status:"success",
    data:{
        user:"john_doe",
        posts:150,
        followers:1200
    },
    timestamp:"2024-01-15"
};
let {
    status1,
    data:{user6,followers},
    timestamp
} = apiResponse;
console.log(status1);
console.log(user);
console.log(followers);
console.log(timestamp);


//Practice Problems
//Problem 1 (reduce)
let numberrs = [1,2,3,4,5,6,7,8,9,10];
let summ =  numberrs.reduce((total, num)=> {
  
    if(num %2 === 0){
        return total+num;
    }
    return total;
},0);
console.log(summ);

//problem 2 (reduce - max)
let product3 = [
 { name: "Bike", price: 125000},
 { name: "Mobile", price: 25000},
 { name: "Watch", price: 5000}
]
let maxPrice1 = product3.reduce((max,product)=>{
    return product.price>max ? product.price:max;
},0);

console.log(maxPrice1);

//problem 3 (Default params)
function calculateArea(length,width = length){
    return area = length*width
}
console.log(calculateArea(15))
//problem 4 (Spread-Arrays)
let fruits2 = ["Apple","Banana","Cherry"];
let vegetables = ["Tomato","Potato","Cucumber"];
let dairy1 = ["Milk","Curd","cheese"];

let groceries1 = [...fruits2,...vegetables,...dairy1];
console.log(groceries1);

//Problem 5 (Spread - Objects)
const user1_ = {
    name: "Farhan",
    Email: "farahn123gmail.com"
}

let fullprofile= {
    ...user1_,city:"Hyderabad",Country: "India",age:22
};
console.log(fullprofile);

//problem 6 (Rest)
function findMax(...numbers){
    return numbers.reduce((max,num)=>{
        return num > max ? num:max;
    })
}
console.log(findMax(11,22,33,44,55,66,77));

//problem 7 (Array Destructing)
let colors_ = ["Black","Red","Purple","Cyan","Turquoise"];
let [first_,third_,last]= colors_
console.log(first_);
console.log(third_);
console.log(last);

//problem 8 (object destructing)
const book = {
    title: "Ego is the Enemy",
    author: "Robert Greene",
    year: 2003,
    pages: 265
};
let {title,author:writtenby} = book;
console.log(title);
console.log(writtenby);

//problem 9 (Combinig Concepts)
const studentS = [
    {name: "Farhan",marks: 89},
    {name: "Farooq",marks: 79},
    {name: "Razzak",marks: 69}

]

let names = studentS.map((student)=>student.name);
let [firsT,seconD,ThirD] = names;
console.log(names);

//Problem 10 (Advanced)
function Advance(name,marks,Email="Not given"){
    student = {
        name: "Farhan",marks: 89,
        name: "Farooq",marks: 79,
        name: "Razzak",marks: 69,
    }
}
Advance(student())
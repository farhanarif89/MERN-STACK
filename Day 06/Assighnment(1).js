{
//Section 1: Basic Object literals
//Question 1: Create an object called car with the following properties:
let car = {
    brand: "Tesla",
    model: "Model 3",


    year: 2024,
    color: "white"
}
console.log(car.brand,car.year);

//Question 2: Create an object called movie with properties
let movie = {
    title: "Inception",
    director: "Christopjer Nolan",
    year : 2010,
    rating: 8.8
}
console.log(movie["director"] ,movie.rating);

//Section 2: Modifying Objects
//Question 1: Create an object student with:
let student = {
    name: "john",
    age: 20,
    grade:"B"
}
student.grade= "A"
console.log(student.grade);

student.city="Mumnbai"
delete student.age;
console.log(student)

//Question 2: Create an object product with:
let product = {
    name: "Laptop",
    price: 50000
}
product.price=45000;
product.brand="Dell";
product.inStock = true;
console.log(product);

// Section 3: Nested Objects
//Question 1: Create a nested object called classroom with the following structure:
let classroom = {
    teacher: {name: "Ms.Smith",subject: "Math"},
    student1: { name:"Alice",grade: "A"},
    student2: { name: "Bob",grade:"B+"}
};

console.log(classroom.teacher.name);
console.log(classroom.student1.grade);
console.log(classroom.student2.name);

//Question 2: Create an object company with nested objects
let company = {
    engineering: {employees: 40,manager:"John"},
    sales:{employees:25,manager:"Sarah"  }
};
console.log(company.engineering.employees);
console.log(company.sales.manager);

company.engineering.employees=45;
console.log(company.engineering.employees);

// Section 4: Array of Objects
//Question 1: Create an array called students containing three student objects:
let students = [
    {student1name: "Emma", age: 20,grade:"A"},
    {student2name: "Liam", age: 21,grade:"B"},
    {student3name: "Olivia", age: 19,grade:"A+"},
    
]

console.log(students[0].student1name);
console.log(students[2].grade);
console.log(students);

//Question 2: Create an array called products with these objects:
let products = [
   { id: 101,name: "phone", price: 30000},
    { id: 102,name: "Laptop", price: 55000},
    { id: 103,name: "Tablet", price: 20000}
]

console.log(products[1].name);
console.log(products[0].price);

 products.push({id: 104,name:"Smartwatch",price:15000});
console.log(products)

//Section 5: Complex Array of Objects
//Question 1: Create an array posts with social media post objects:
let posts = [
    {username:"tech_guru",content:"Learning JavaScript!",Likes: 150},
    {username:"code_ninja",content:"Arrays are awesome!",Likes: 200},
];

console.log(posts[0].content);
console.log(posts[1].Likes);

posts[0].Likes=175;
console.log(posts[0].Likes);

//Question 2: Create an array courses containing:
let courses = [
    {name: "JavaScript",duration: 40,instructor:"Zayeem sir"},
    {name: "Python",duration: 35,instructor:"Farooq sir"},
    {name: "React",duration: 30,instructor:"Farhan sir"}
    
]

console.log(courses[1].instructor)
console.log(courses[0].duration)
courses[2].duration=32
console.log(courses[0])
console.log(courses[1])
console.log(courses[2])

}

//Section 6: Math Object Basics
//Question 1: Use the Math object to:
console.log("π value is:",Math.PI);
console.log("The power of 2^5 is:",Math.pow(2,5));
console.log("The absolute value of -25 is:",Math.abs(-25));

//Question 2: Use Math methods to:
console.log("floor value of 7.8",Math.floor(7.8));
console.log("ceil value of 7.2",Math.ceil(7.2));
console.log("the value of 3^4",Math.pow(3,4));
console.log("Absolute value of -100",Math.abs(-100));

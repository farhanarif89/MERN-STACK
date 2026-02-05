// The DOM makes your webpage interactive and dynamic!
console.log(document); // Shows your entire HTML page

//2. The document Object
// Method 1: See it as HTML
console.log(document);
// Output: Shows HTML tags like <html>, <body>, <h1>...
// Method 2: See it as a JavaScript object
console.dir(document);
// Output: Shows all properties and methods you can use

//3. Selecting Elements by ID
//Example 1: Select the Main Image
let mainImage = document.getElementById("mainImg")
console.log(mainImage);

//Example 2: Select the Heading
//let heading = document.getElementById("heading1");
//console.log(heading)

//Example 3: Check if Element Exists
let element = document.getElementById("nonexistent");
console.log(element);

//4. Selecting Elements by Class Name
//Example 1: Select All Small Images
let oldImages1 = document.getElementsByClassName("oldImg");
console.log(oldImages1);
//console.log(oldImages.length);

//Example 2: Access Individual Elements
let oldImages= document.getElementsByClassName("oldImg");
console.log(oldImages[0]);
console.log(oldImages[1]);
console.log(oldImages[2]);

//Example 3: Loop Through the Collection
let boxlinks = document.getElementsByClassName("boxLink");
console.log(boxlinks);

//5. Selecting Elements by Tag Name
let paragraphs1 = document.getElementsByTagName("p")
console.log(paragraphs1);

//Example 2: Count elements
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs.length);


//Example 3: Select All Links
let allLinks = document.getElementsByTagName("a");
console.log(allLinks);

//Example 4: Select all images
let allImages = document.getElementsByTagName("img");
console.log(allImages);

//6. Query Selectors (The Modern Way!)
//Example 1: Select by ID
let heading = document.querySelector("#heading1");
console.log(heading);

//Example 2: Select by Class (First Match Only)
let firstOldImage = document.querySelector("oldImg");
console.log(firstOldImage);

//Example 3: Select All Elements with querySelectorAll
let allOldImages = document.querySelectorAll(".oldImg");
console.log(allOldImages);

//Example 4: Select by Tag
let firstParagraph = document.querySelector("p")
console.log(firstParagraph);

//Example 5: Complex Selectors (Links Inside a Specific Div)
let boxLinks = document.querySelectorAll(".box a");
console.log(boxLinks);

//7. Reading and Changing Content
//8. innerText
//Example 1: Get Visible Text
let para = document.querySelector("#description");
console.log(para.innerText);

//Example 2: Change Heading Text
let heading1 = document.querySelector("#heading1");
heading1.innerText = "Our Amazing Solar System";

//Example 3: Get Text from Multiple Elements
let firstPara = document.querySelector("p");
console.log(firstPara.innerText);

//9.textContent
//Example 1: Get All Text Content
let Para = document.querySelector("#description");
console.log(Para.textContent);

//Example 2: Change Text content
let Heading = document.querySelector("h1");
Heading.textContent = "Welcome to Space!";

//Example 3: compare with innerText
let Element1 = document.querySelector("#description");
console.log(Element1.innerText);
console.log(Element1.textContent);

//10. innerHTML
//Example 1: See the HTML Structure
let para1 = document.querySelector("p");
console.log(para.innerHTML);

//Example 2: Add HTML Tags
let Headings = document.querySelector("#heading1");
Headings.innerHTML= "<u>The Solar System</u>";

//Example 3: Add complex HTML
let heading_ = document.querySelector("h2");
heading_.innerHTML= "The <span style='color: aqua;'>Solar </span>System"

//Example 4: Read Links from Paragraph
let PARA = document.querySelector("p");
console.log(PARA.innerHTML);

//Exercise 1: Selection Practice
//// 1. Select the main image by its ID
let MainImg = document.getElementById("MainImg");
console.log(MainImg);

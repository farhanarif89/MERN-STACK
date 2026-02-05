//JavaScript Day 12: DOM Events
//2. Event Listeners with addEventListener
//Example 1: Basic Button Click
//let btn = document.querySelector("button");

//btn.addEventListener("click", function(){
    //console.log("Button was clicked!");
  //  alert("You clicked me!")
//})

//Example 2: Multiple Listeners on Same Element
//let button= document.querySelector("#myBtn");

//First listener
/*button.addEventListener("click",function(){
    console.log("First Action");
});
*/
/*
//Second Listener(doesn't overwrite the first!)
button.addEventListener("dblclick", function(){
    console.log("Second action");
});
*/
//Example 3: Paragraph Click Counter
/*
let para = document.querySelector("p");
let count = 0;

para.addEventListener("click", function(){
    count++;
    para.innerText= `You clicked me ${count} times`;

});
*/

// 3. Mouse & Pointer Events
// Example 1: Hover Color Change
/*
let box  = document.querySelector(".box");
box.addEventListener("mouseenter",function(){
    box.style.backgroundColor = "aqua";
    console.log("Mouse entered!");
});

box.addEventListener("mouseleave",function(){
    box.style.backgroundColor = "red";
    console.log("Mouse exited!");
});
*/
//Example 2: Click to Toggle Visibility
/*
let hideBTn = document.querySelector("#hideBtn");
let content = document.querySelector("#content");

hideBTn.addEventListener("click",function(){
    if(content.style.display === "none"){
        content.style.display = "block";
        hideBTn.innerText = "Hide";
    } else {
        content.style.display = "none";
        hideBTn.innerText = "Show";
    }
})
    */
//Example 3: Double Click to Edit
/*
let heading = document.querySelector("h1");
heading.addEventListener("dblclick", function() {
 heading.innerText = "You double-clicked me!";
 heading.style.color = "red";
});
*/

//Example 4: Interactive Card Hover
/*let card = document.querySelector(".card");
card.addEventListener("mouseenter",function(){
    card.style.transform = "scale(1.1)";
    card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
})

card.addEventListener("mouseleave",function(){
    card.style.transform = "scale(1.1)";
    card.style.boxShadow = "0 10px 30px rgba(1,1,1,1)";
})
    */

//4. The this Keyword in Event Listeners
//Example 1: Universal Color Changer
/*
let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let button = document.querySelector("button");

function changeColor (){
    this.style.backgroundColor = "lightblue";
        console.log(this.innerText +"was clicked!");

 }

h1.addEventListener("click",changeColor);
h2.addEventListener("click",changeColor);
button.addEventListener("click",changeColor);
*/

//Example 2: Toggle Class on Click
/*let boxes = document.querySelectorAll(".box");

function toggleActive(){
    this.classList.toggle("active");
}

*/

//Example 3: Delete Button
/*let deleteButtons = document.querySelectorAll(".delete-btn")

function removeItem(){
    this.parentElement.remove();
    console.log("Item deleted!");
}

for (let btn of deleteButtons){
    btn.addEventListener("click",removeItem);

}
*/

//Example 4: Highlight on Hover (Multiple Elements)
/*
let menuItems= document.querySelectorAll(".menu-item");

function highlight(){
    for(let item of menuItems){
        item.style.fontWeight= "normal";
    }
    this.style.fontWeight="bold";
}

for(let item of menuItems){
    item.addEventListener("click",highlight)
}
*/

//5. Keyboard Events
//Example 1: Display Typed Character
/*
let input = document.querySelector("input");

input.addEventListener("keydown",function(event){
    console.log("Key:",event.key);
    console.log("Code:",event.code)
})
*/

//Example 2: Arrow Key Navigation (Game Controls)
// let player = document.querySelector("#player");

// document.addEventListener("keydown",function(event){
//     if(event.code === "ArrowUp"){
//         console.log("Move Up");
//         player.style.top=(parseInt(player.style.top)-10) + "px";
//     }else if(event.code === "ArrowDown") {
//         console.log("Move Down");
//         player.style.top = (parseInt(player.style.top)+ 10)+"px";

//     } else if (event.code === "ArrowLeft"){
//         console.log("Move Left");
//         player.style.left = (parseInt(player.style.left)-10)+"px";

//     }else if (event.code === "ArrowRight"){
//         console.log("Move Right");
//          player.style.left = (parseInt(player.style.left)+10)+"px";

//     }
// })

//Example 3: Enter Key to Submit
// let searchBox = document.querySelector("#search");

// searchBox.addEventListener("keydown",function(event){
//     if(event.key === "Enter"){
//         console.log("Searching for:",searchBox.value);
//         alert("You searched for:" + searchBox.value);
//     }
// });

//Example 4: Keyboard Shortcut (Ctrl + S)
// document.addEventListener("keydown",function(event){
//     if(event.ctrlKey && event.key==="s"){
//         event.preventDefault();
//         console.log("Custom save triggered!");
//         alert("Content saved!");
//     }
// });

//Example 5: Character Limit Warning
// let textarea = document.querySelector("textarea");
// let counter = document.querySelector("#counter");

// textarea.addEventListener("keyup",function(){
//     let length = textarea.value.length;
//     counter.innerText = length+" /100 characters";

//     if (length > 100){
//         counter.style.color = "red";
//     } else {
//         counter.style.color = "black";
//     }
// });

//6. Form Events & preventDefault()
//Example 1: Basic Form Submission Prevention
// let form = document.querySelector("form");

// form.addEventListener("submit",function(event){
//     event.preventDefault();
//     console.log("Form submitted!");
// });

//Example 2: Login Form Handler
let loginForm = document.querySelector("#loginForm");
loginForm.addEventListener("submit", function(event) {
 event.preventDefault();

 let username = document.querySelector("#username").value;
 let password = document.querySelector("#password").value;

 console.log("Username:", username);
 console.log("Password:", password);

 alert("Welcome, " + username + "!");
});
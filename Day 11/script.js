//JavaScript Day 11: DOM Manipulation
//1. Manipulating Attributes
//Example 1: Get the ID of an element
//let solarImg = document.querySelector('img');
//let idName = solarImg.getAttribute('id');
//console.log(idName);

//Example 2: Change the ID
/*let solarImg = document.querySelector('img');
solarImg.setAttribute('id', 'galaxyImg');

//Example 3: Change the image source
let solarImg1 = document.querySelector('img');
solarImg1.setAttribute('src','assets/earth.jpg');

//Example 4: Get and change a link's href
let link = document.querySelector('a');
console.log(link.getAttribute('href'));


//Example 4: Get and change a link's href
let link1 = document.querySelector('a');
console.log(link.getAttribute('href')); // Current link
link.setAttribute('href', '');

//Example 5: Check if an attribute exists
let heading = document.querySelector('h1');
let headId = heading.getAttribute('id');
console.log(headId);
*/

//2. Manipulating Style (Inline)
//Example 1: Change text color
/*let heading = document.querySelector('h1');
heading.style.color = 'wheat';

//Example 2: Change background color (camelCase!)
let heading1 = document.querySelector('h1');
heading1.style.backgroundColor = 'black';

//Example 3: Change multiple styles
let para = document.querySelector('p');
para.style.color = 'white';
para.style.fontSize = '20px';
para.style.padding = '15px';

//Example 4: Change image size
let img = document.querySelector('img');
img.style.width = '500px';
img.style.borderRadius = '10px';

//Example 5: Hide an element
let box = document.querySelector('.box');
box.style.display = 'none'; // Element disappears
*/
//3. The classList Property
//Example 1: Add a class
let para1 = document.querySelector('p');
para1.classList.add('green')

//Example 2: Remove a class
let para2 = document.querySelector('p')
para1.classList.remove('green')

//example 3: Check if a class Exists
let para3 = document.querySelector('p');
console.log(para3.classList.contains('green'));

//Example 4: Toggle a class
let para4 = document.querySelector('p');
para1.classList.toggle('green');
para1.classList.toggle('green');

//Example 5: Toggle on button click
let box = document.querySelector('.box');
let btn = document.querySelector('button');
btn.addEventListener('click',function(){
    box.classList.toggle('highlight');
});


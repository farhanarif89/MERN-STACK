//Section 1:String methods & Arrays
//Q no.1
let userInput = "  HeLLo jaVaScRiPt"
let clearuserInput = userInput.trim().toLowerCase();
console.log(clearuserInput);
//console.log(userInput);

//Problem 2
let email = " USER@EXAMPLE.COM"
let formattedEmail = email.trim().toLowerCase();
console.log(formattedEmail);

//Section 2:index Of Method
//Problem 3
let sentence = "JavaScript is awesome and JavaScript is fun";
let indexofAwesome = sentence.indexOf("awesome");
console.log("index of awesome is : ",indexofAwesome);

let indexofJavaScript = sentence.indexOf(" JavaScript");
console.log("index of first occurence of javaScript : ",indexofJavaScript);

//problem 4 
let message = "Welcome to coding class";
if (message.indexOf("coding")){
    console.log("Found coding")
}else {
    console.log("Coding not found");
}

//Seciton 3: Method chaining
//problem 5
let rawData = "  MESSY iNpuT ";
let processedData = rawData.trim().toLowerCase();
console.log(processedData);
console.log(rawData);

//problem 6
let password = " MyP@ssw0rd123"
let securePassword = password.trim().slice(0,9).toUpperCase();
console.log(securePassword);





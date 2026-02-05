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

//Section 4: String slicing
//prblem 7
let fullName = "Alexander Hamilton";
let firstname= fullName.slice(0,9);
let lastname = fullName.slice(10);
console.log(firstname);
console.log(lastname);

//problem 8
let phone = "9876543210";
let areaCode = phone.slice(0,4);
let lastFour = phone.slice(5,10);
console.log("Area code:",areaCode,"lastFour:",lastFour);

//Section 5: Replace Method
//problem 9
let announcement = "The event will happen on Monday and Monday only";
let updatedAnnouncement = announcement.replace("Monday" , "Friday");
console.log(updatedAnnouncement);

//problem 10
let template = "Hello NAME,welcome to our website";
let personalizedMessage = template.replace("NAME","Alice");
console.log(personalizedMessage);

//section 6: Basic Arrays
//problem 11 
let colors = ["red","greeen","yellow","blue"];
let item4 = colors.length-1;
console.log(colors);
console.log(colors[0]);
console.log(colors[item4])

//problem 12
let scores = [85,92,78,90,88];
console.log(scores[2]);
console.log(scores[0]= 95);
console.log(scores);

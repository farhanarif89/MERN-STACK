//JavaScript Day 13: Asynchronous JavaScript – Callbacks & Promises
//1. JavaScript is Single-Threaded
//Synchronous Execution (The Default Behavior)
// console.log("Step 1:Starting the program")
// console.log("Step 2: Doing some work")
// console.log("Step 3: Finishing up");
// 
//The Blocking Problem
// console.log("Before the long calculation");
// 
// for (let i = 0; i < 5000000000; i++) {
// Heavy calculation
// }
// console.log("After the long calculation");
// 
//2. Synchronous vs. Asynchronous Operations
//Synchronous Code: Instant Execution
// 
// let x = 10;
// let y = 20;
// 
// let sum = x + y;
// console.log(sum);
// 
// let name = "Alice";
// let greeting = "Hello," + name;
// console.log(greeting);
// 
//Asynchronous Code: Operations That Take Time
// console.log("Starting");
// 
// setTimeout(()=>{
    // console.log("This appears after 2 seconds")
// },2000);
// 
// console.log("Ending");

//3. I/O Bound vs. CPU Bound Tasks
//CPU Bound Tasks
// function fibonacci(n){
//     if(n<=1) return n;
//     return fibonacci(n-1) +fibonacci(n-2);
// }

// console.log("Calculating...");
// let result = fibonacci(40);
// console.log("Result:",result);
// console.log("Done!");

//I/O Bound Tasks
//// I/O Bound - Waiting for external resource
// fetch('https://api.example.com/data')
//  .then(response => response.json())
//  .then(data => console.log(data));
// console.log("Request sent, but not waiting!");

//4. setTimeout: Your First Async Function
// console.log("1. Program starts");
// setTimeout(() => {
//  console.log("2. This runs after 2 seconds");
// }, 2000);
// console.log("3. Program continues immediately");

//Multiple Timers
// console.log("Open CGC Portal");
 
// setTimeout (()=>{
//     console.log("Header loaded");
// },1000);

// setTimeout(()=>{
//     console.log("Student data loaded");

// },2000)

// setTimeout(() => {
//  console.log("Footer loaded");
// }, 500);
// console.log("Portal structure ready");

//Real Example: Form Submission Simulation
// function submitForm(){
//     console.log("Submitting form...");

//     setTimeout(()=>{
//         console.log("Form submitted successfully!");
//         console.log("Redirecting to dashboard...");
//     },1500);
//     console.log("Please wait...");
// }

// submitForm();

//5. Callback Functions
/*
function greet(name,callback){
    console.log("Hello,"+ name);
    callback();
}

function sayGoodbye(){
    console.log("Goodbye!");
}

greet("Alice",sayGoodbye);
*/
// //Callbacks with Asynchronous Operations
// function fetchStudentData(studentId, callback) {
//  console.log("Fetching data for student ID:", studentId);

 // Simulate database delay
 /*
 setTimeout(() => {
 let studentData = {
 id: studentId,
 name: "Rahul Sharma",
 course: "Computer Science"
 };

 console.log("Data fetched successfully!");
 callback(studentData); // Pass data to callback
 }, 2000);
}
function displayStudent(data) {
 console.log("Displaying student:");
 console.log("Name:", data.name);
 console.log("Course:", data.course);
}
fetchStudentData(101, displayStudent);
*/
//Real-World Analogy: Car Service
// function serviceVehicle(carModel, phoneNumber) {
//  console.log("Received", carModel, "for service");
//  console.log("Customer can leave now");
// 
//  setTimeout(() => {
//  console.log("Service complete!");
//  phoneNumber(); // Call the customer back
//  }, 3000);
// }
// function customerCallback() {
//  console.log("📞 Ring ring! Your car is ready!");
//  console.log("Customer returns to pick up car");
// }
// serviceVehicle("Honda City", customerCallback);

//6. Callback Hell (The Pyramid of Doom)
//Example: Sequential Tasks
// Task: Change background color in sequence
// Red (1s) // Red (1s) →→ Orange (1s) Orange (1s) →→ Gr Green (1s) een (1s) →→ Blue (1s)
// function changeColor(color,delay,callback){
//     setTimeout(()=>{
//         document.body.style.backgroundColor = color;
//         console.log("Changed to:",color);
//         if(callback) callback();
//     },delay);
// }

// changeColor("red",1000,()=>{
//  changeColor("orange",1000,()=>{
//     changeColor("green",1000,()=>{
//         changeColor("blue",1000,()=>{
//             console.log("All colors done")
//         })
//     })
//  })    
// })

//A More Complex Example: User Registration Flow
// Imagine: Register // Imagine: Register →→ Send Email Send Email →→ Update Database Update Database →→ Send W Send Welcome SMS elcome SMS
// function registerUser(username,callback){
//     setTimeout(()=>{
//         console.log("User registered:",username);
//         callback();
//     },1000);
// }

// function sendVerificationEmail(callback){
//     setTimeout(()=>{
//         console.log("Verification email sent");
//         callback();
//     },1000);
// }

// function updateDatabase(callback){
//     setTimeout(()=>{
//         console.log("Database Upadated")
//         callback();
//     },1000);
// }

// function sendWelcomeSms(callback){
//     setTimeout(()=>{
//         console.log("Welcome SMS sent");
//         callback();
//     },1000);
// }

// registerUser("Farhan",()=>{
//     sendVerificationEmail(()=>{
//         updateDatabase(()=>{
//             sendWelcomeSms(()=>{
//                 console.log("Registration complete")
//             })
//         })
//     })
// })

//7. Promises: The Solution
// Creating a Promise
// let myPromise = new Promise((resolve,reject)=>{
   // Asynchronous operation here
    // let success = true;
// 
    // if (success){
        // resolve("Operation successful!"); //Fullfills the promise
    // } else{
        // reject("Operation Failed!"); // Reject the promise
    // }
// })
// 
//Real-World Analogy: Fast-Food Order

//Basic Promise Example

// let internetSpeed = "fast";

// let downloadFile = new Promise((resolve,reject)=>{
//     console.log("Downlaod started..");

//     setTimeout(()=>{
//         if (internetSpeed === "fast"){
//             resolve("File downloaded successfully!");
//         }else {
//             reject("Download Failed:Slow internet")
//         }
//     },2000)
// });

// console.log("Download initiated");
// console.log(downloadFile);

//Real Example: Database Operation

// function saveToDatabase(data){
//     return new Promise((resolve,reject)=>{
//         console.log("Saving to database..")
        
//         setTimeout(()=>{
//             let dbAvailable = true;
//             if(dbAvailable){
//                 resolve("Data saved successfully");
//             }else {
//                 reject("Database connection failed")
//             }
//         },2000)
//     })
// }
// let savePromise = saveToDatabase({name:"John",age:22});
// console.log(savePromise);

//8. Consuming Promises: .then() and .catch()
//The .then() Method

// let promise = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve("Success! Data is here.")
//     }, 1000);
// });

// promise.then((message)=>{
//     console.log(message)
// });

//The .catch() Method
// let promise = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("Error! something went wrong.")
//     },1500)
// });

// promise.catch((error)=>{
//     console.log(error);
// })

//Using Both Together
// let loginStatus = "success";

// let loginPromise = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         if(loginStatus === "success"){
//             resolve("Login successful! Welcome back.");
//         } else {
//             reject("Login failed! Invalid credentials.")
//         }
//     },1500)
// })

// loginPromise
// .then((message)=>{
//     console.log("✅",message);
//     console.log("Redirecting to dashboard");
// })
// .catch((error)=>{
//     console.log("❌",error);
//     console.log("Please try again.")
// });


//Real API Example

// function fetchUserProfile(userId) {
//  return new Promise((resolve, reject) => {
//  console.log("Fetching user profile...");

//  setTimeout(() => {
//  if (userId > 0) {
//  resolve({
//  id: userId,
//  name: "Priya Sharma",
//  email: "priya@example.com",
//  role: "Student"
//  });
//  } else {
//  reject("Invalid user ID");
//  }
//  }, 2000);
//  });
// }
// // Success case
// fetchUserProfile(101)
//  .then((user) => {
//  console.log("User found!");
//  console.log("Name:", user.name);
//  console.log("Email:", user.email);
//  })
//  .catch((error) => {
//  console.log("Error:", error);
//  });
// // Failure case
// fetchUserProfile(-1)
//  .then((user) => {
//  console.log("User found!", user);
// console.log("User found!", user);
//  })
//  .catch((error) => {
//  console.log("Error:", error); // This will run
//  });

 //Finally Method (Bonus)
// let loadingSpinner = true;

// fetchData()
// .then((data)=>{
//     console.log("Data:",data);
// })
// .catch((error)=>{
//     console.log("Error:",error);
// })
// .finally(()=>{
//     loadingSpinner= false;
//     console.log("Loading complete - hide spinner")
// })

//9. Promise Chaining: Escaping Callback Hell
// function step1(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log("Step 1 complete");
//             resolve("Data ffrom step 1");
//         },1000)
//     })
// }

// function step2(previousData){
// return new Promise((resolve)=>{
//     setTimeout(() => {
//         console.log("Step 2 complete");
//         console.log("Received:",previousData);
//         resolve("Data from step 2")
//     }, 1000);
// })
// }

// function step3 (previousData){
//     return new Promise((resolve)=>{
//         setTimeout(() => {
//             console.log("Step 3 complete");
//             console.log("Received:",previousData);
//             resolve("Final result");
//         }, 1000);
//     })
// }

// step1()
// .then((result1)=>{
//     return step2(result1);
// })
// .then((result2)=>{
//     return step3(result2);
// })
// .then((finalResult)=>{
//     console.log("All done!",finalResult);
// })
// .catch((error)=>{
//     console.log("Error at some step:",error);
// });

//Refactoring the Color Change Example
//Before (Callback Hell):
// 
// changeColor("red",1000,()=>{
    // changeColor("orange",1000),()=>{
        // changeColor("green",1000,()=>{
            // changeColor("aqua",1000,()=>{
                // console.log("Done!");
            // })
        // })
    // }
// })
// 
//After (Promise Chain):
// function changeColorPromise(color,delay){
//     return new Promise((resolve)=>{
//         setTimeout(() => {
//             document.body.style.backgroundColor = color;
//             console.log("Changed to",color);
//             resolve();
//         }, delay);
//     })
// }

// //Clean,flat,readalble!
// changeColorPromise("red",1000)
// .then(()=>{
//     return changeColorPromise("orange",1000);
// })
// .then(()=>{
//     return changeColorPromise("green",1000);
// })
// .then(()=>{
//     return changeColorPromise("aqua",1000);
// })
// .then(()=>{
//     console.log("All colors compplete!");
// })
// .catch((error)=>{
//     console.log("Error:",error);
// });

// //Real-World Example: User Registration (Refactored)
// //Before (Callback Hell):
// registerUser("john_doe",()=>{
//     sendVerificationEmail(()=>{
//         updateDatabase(()=>{
//             sendWelcomeSMS(()=>{
//                 console.log("Registration complete!");
//             });
//         });
//     });
// });

// //After (Promise Chain):
// function registerUser(username) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  console.log("✅ User registered:", username);
//  resolve(username);
//  }, 1000);
//  });
// }
// function sendVerificationEmail(username) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  console.log("✅ Verification email sent to", username);
//  resolve(username);
//  }, 1000);
//  });
// }
// function updateDatabase(username) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  console.log("✅ Database updated for", username);
//  resolve(username);
//  }, 1000);
//  });
// }
// function sendWelcomeSMS(username) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  console.log("✅ Welcome SMS sent to", username);
//  resolve(username);
//  }, 1000);
//  });
// }
// // Beautiful, readable chain!
// registerUser("john_doe")
//  .then(sendVerificationEmail)
//  .then(updateDatabase)
//  .then(sendWelcomeSMS)
//  .then((username) => {
//  console.log("🎉 Registration complete for", username);
//  })
//  .catch((error) => {
//     console.log("❌ Registration failed:", error);
//  });
//  //Passing Data Through the Chain
//  function getUser(userId) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  resolve({ id: userId, name: "Alice" });
//  }, 1000);
//  });
// }
// function getUserOrders(user) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  resolve({
//  user: user,
//  orders: ["Order1", "Order2", "Order3"]
//  });
//  }, 1000);
//  });
// }
// function calculateTotal(data) {
//  return new Promise((resolve) => {
//  setTimeout(() => {
//  resolve({
//  user: data.user,
//  orders: data.orders,
//  total: 2500
//  });
//  }, 1000);
//  });
// }
// getUser(101)
//  .then((user) => {
//  console.log("Got user:", user.name);
//  return getUserOrders(user);
//  })
//  .then((data) => {
//  console.log("Got orders:", data.orders);
//  return calculateTotal(data);
//  })
//  .then((finalData) => {
//  console.log("User:", finalData.user.name);
//  console.log("Total orders:", finalData.orders.length);
//  console.log("Total amount:", finalData.total);
//  })
//  .catch((error) => {
//     onsole.log("Error:", error);
//  })

 //Practice Exercises
 //Exercise 1: Simple Promise
function checkResult(marks){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if (marks >= 40){
                resolve("Passed! Congratulations!");
            } else {
                reject("Failed, Better luck next time.");
            }
        },1000)
    });
}

//Test it
checkResult(75)
    .then((message)=>console.log(message))
    .catch((error)=>console.log(error));

//Exercise 2: Promise Chaining
//Create a chain that simulates: Login → Fetch Profile → Fetch Posts

function login(username){
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            console.log("logged in as",username);
            resolve(username);
        },1000);
    });
}

function fetchProfile(username){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({username: username, bio:"Web Developer"})
        },1000);
    });
}

function fetchPosts(profile){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                profile: profile,
                posts: ["Post 1","Post 2","Post 3"]
            });
        },1000);
    });
}
// Chain them together
login("alice_dev")
.then(fetchProfile)
.then(fetchPosts)
.then((data)=>{
    console.log("Profile:",data.profile);
    console.log("Posts:",data.posts);
})
.catch((error)=>console.log("Error:",error));

//Exercise 3: Error Handling
//Create a Promise that randomly succeeds or fails.
function randomOperation() {
 return new Promise((resolve, reject) => {
 setTimeout(() => {
 let random = Math.random();
 if (random > 0.5) {
 resolve("Success! Random value: " + random);
 } else {
 reject("Failed! Random value: " + random);
 }
 }, 1000);
 });
}
randomOperation()
 .then((message) => console.log("✅ ", message))
 .catch((error)=>console.log("❌",error));
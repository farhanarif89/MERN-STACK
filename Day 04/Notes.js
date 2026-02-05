//Introduction To Methods
//Syntax: variable.methodName()

//Example 1: Using Console.log() method
console.log("Hello World");

// Example 2: Using alert() method
alert("Welcome to JavaScript!");

// Example 3: Calling methods on strings
let text2 = "JavaScript";
text2.toUpperCase();

// Example 4: Methods can return values
let message1 = " hello ";
let cleaned = message1.trim();
console.log(cleaned); // "hello"

// Example 5: Some methods take arguments
let word1 = "Mountains";
word.slice(0, 5); // "Mount"

//The .Trim() Method
//Syntax: string.trim()
// Example 1: Basic trimming
let username = "  coding_wizard  ";
let clean = username.trim();
console.log(clean);

// Example 2: Trimming user input
let email1 = " user@example.com ";
let cleanEmail = email1.trim();
console.log(cleanEmail); // "user@example.com"

// Example 3: Only removes leading and trailing spaces
let text1 = " hello world ";
console.log(text1.trim()); // "hello world" (middle spaces remain)

// Example 4: Original string unchanged
let original = " test ";
let trimmed = original.trim();
console.log(original); // " test " (still has spaces)
console.log(trimmed); // "test"

// Example 5: Trimming empty spaces
let input = " ";
console.log(input.trim()); // "" (empty string)

// Strings are Immutable
// Example 1: String methods return new strings
let greeting = "hello";
greeting.toUpperCase();
console.log(greeting); // "hello" (unchanged)

// Example 2: Must store the result
let message2 = "javascript";
let upper = message2.toUpperCase();
console.log(message2); // "javascript" (original unchanged)
console.log(upper); // "JAVASCRIPT" (new string)

// Example 3: Cannot change individual characters
let word = "cat";
word[0] = "b"; // This doesn't work!
console.log(word); // "cat" (still unchanged)

// Example 4: Multiple operations create multiple strings
let text7 = " HELLO ";
let result = text7.trim().toLowerCase();
console.log(text7); // " HELLO " (original)
console.log(result); // "hello" (new string)

// Example 5: Concatenation creates new strings
let first = "Hello";
let second = " World";
let combined = first + second;
console.log(first); // "Hello" (unchanged)
console.log(combined); // "Hello World" (new string)

//Case Conversion Methods
//.toUpperCase() : Converts all characters to uppercase
//.toLowerCase() : Converts all characters to lowercase

// Example 1: Converting to uppercase
let msg = "JavaScript is Fun";
console.log(msg.toUpperCase()); // "JAVASCRIPT IS FUN"

// Example 2: Converting to lowercase
let shout = "STOP YELLING";
console.log(shout.toLowerCase()); // "stop yelling"

// Example 3: Comparing user input (case-insensitive)
let userInput = "YeS";
if (userInput.toLowerCase() === "yes") {
 console.log("User agreed!");
}

// Example 4: Mixed case conversion
let mixed1 = "HeLLo WoRLd";
console.log(mixed1.toLowerCase()); // "hello world"
console.log(mixed1.toUpperCase()); // "HELLO WORLD"

// Example 5: Working with email addresses
let email = "User@EXAMPLE.COM";
console.log(email.toLowerCase()); // "user@example.com"

//String Methods with Arguments - indexOf()
//Syntax: string.indexOf(searchValue)

// Example 1: Finding a character
let str6 = "Hello World";
console.log(str6.indexOf("W")); // 6
console.log(str6.indexOf("o")); // 4 (first occurrence)

// Example 2: Finding a substring
let sentence1 = "I love JavaScript";
console.log(sentence1.indexOf("love")); // 2
console.log(sentence1.indexOf("Java")); // 7

// Example 3: Character not found
let text4 = "Hello World";
console.log(text4.indexOf("z")); // -1

// Example 4: Case sensitivity
let word = "JavaScript";
console.log(word.indexOf("java")); // -1 (case matters!)
console.log(word.indexOf("Java")); // 0

// Example 5: Checking if substring exists
let message8 = "Welcome to coding";
if (message8.indexOf("coding") !== --1) {
 console.log("Found the word coding!");
}

// Example 1: Finding a character
let str = "Hello World";
console.log(str.indexOf("W")); // 6
console.log(str.indexOf("o")); // 4 (first occurrence)
// Example 2: Finding a substring
let sentence = "I love JavaScript";
console.log(sentence.indexOf("love")); // 2
console.log(sentence.indexOf("Java")); // 7
// Example 3: Character not found
let text = "Hello World";
console.log(text.indexOf("z")); // -1
// Example 4: Case sensitivity
let word = "JavaScript";
console.log(word.indexOf("java")); // -1 (case matters!)
console.log(word.indexOf("Java")); // 0
// Example 5: Checking if substring exists
let message = "Welcome to coding";
if (message.indexOf("coding") !== --1) {
 console.log("Found the word coding!");
}

//Method Chaining
// Example 1: Basic chaining
let msg1 = " hello ";
let result1 = msg1.trim().toUpperCase();
console.log(result1); // "HELLO"

// Example 2: Thr3ee methods chained
let input1 = " JAVASCRIPT ";
let clean2 = input1.trim().toLowerCase().slice(0, 4);
console.log(clean2); // "java"

// Example 3: Cleaning user input

let username4 = " UserName123 ";
let processed = username4.trim().toLowerCase();
console.log(processed); // "username123"

// Example 4: Complex chaining
let text3 = " Hello World ";
let output = text3.trim().toUpperCase().replace("HELLO", "HI");
console.log(output); // "HI WORLD"

// Example 5: Order matters in chaining
let word = "javascript";
console.log(word.slice(0, 4).toUpperCase()); // "JAVA"
console.log(word.toUpperCase().slice(0, 4)); // "JAVA" (same result)

//Slice strings
// Example 1: Basic slicing
let word = "Mountains";
console.log(word.slice(0, 5)); // "Mount"
console.log(word.slice(5)); // "ains"

// Example 2: Extracting middle portion
let text6 = "JavaScript";
console.log(text6.slice(4, 10)); // "Script

// Example 3: Slicing from an index to end
let message9 = "Hello World";
console.log(message9.slice(6)); // "World"

// Example 4: Using negative indices (from end)
let lang = "JavaScript";
console.log(lang.slice(--6)); // "Script"
console.log(lang.slice(0, --6)); // "Java"

// Example 5: Getting first and last characters
let name = "Alexander";
console.log(name.slice(0, 1)); // "A" (first)
console.log(name.slice(--1)); // "r" (last)

//Replacing Substrings
//Syntax: string.replace(oldValue, newValue)

// Example 1: Basic replacement
let fruit = "I love apple pie";
console.log(fruit.replace("apple", "cherry")); // "I love cherry pie"

// Example 2: Only first occurrence is replaced
let texts = "I love apple pie and apple juice";
console.log(texts.replace("apple", "orange"));
// "I love orange pie and apple juice"

// Example 3: Case sensitivity
let messagee = "Hello hello HELLO";
console.log(messagee.replace("hello", "hi")); // "Hello hi HELLO"

// Example 4: Replacing spaces
let sentences = "Hello World";
console.log(sentences.replace(" ", "-")); // "Hello-World"

// Example 5: Chaining with replace
let str3 = " javascript ";
let results = str3.trim().replace("java", "type");
console.log(results); // "typescript"

//Introduction to Array
//Syntax: let arrayName = [item1, item2, item3];

// Example 1: Creating a simple array
let colors = ["red", "green", "blue"];
console.log(colors); // ["red", "green", "blue"]

// Example 2: Accessing array elements (0-indexed)
let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]); // "apple"
console.log(fruits[2]); // "mango"

// Example 3: Arrays with different data types
let mixed = ["hello", 42, true, 3.14];
console.log(mixed[1]); // 42
console.log(mixed[3]); // 3.14

// Example 4: Array length property

let numbers = [10, 20, 30, 40];
console.log(numbers.length); // 4

// Example 5: Accessing last element
let items = ["first", "second", "third", "fourth"];
let lastIndex = items.length -- 
console.log(items[lastIndex]); // "fourth"

//Arrays are Mutable
// Example 1: Changing an element
let fruits1 = ["mango", "apple", "litchi"];
fruits1[0] = "banana";
console.log(fruits); // ["banana", "apple", "litchi"]

// Example 2: Modifying multiple elements
let numbers2 = [1, 2, 3, 4];
numbers2[0] = 10;
numbers2[3] = 40;
console.log(numbers2); // [10, 2, 3, 40]

// Example 3: Changing last element
let colors1 = ["red", "green", "blue"];
colors1[colors1.length -- 1] = "yellow";
console.log(colors1); // ["red", "green", "yellow"]

// Example 4: Arrays vs Strings mutability
let arr = ["a", "b", "c"];
arr[0] = "z"; // Works!
console.log(arr); // ["z", "b", "c"]
let str = "abc";
str[0] = "z"; // Doesn't work
console.log(str); // "abc" (unchanged)

// Example 5: Updating based on condition

let scores = [85, 90, 75, 88];
if (scores[2] < 80) {
 scores[2] = 80; // Bump up the low score
}
console.log(scores); // [85, 90, 80, 88]
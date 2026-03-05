/////////////////// CHAPTER 1 ALERT////////////////////////////

// Question 1: write a script to greet your website visitor using js alert box?
// alert ("Welcome to our website! Hope you have great experience.😊");


// Question 2: write a script to display following message on your web page?
// alert("Error! Please enter a valid password.");


// Question 3: write a script to display following message on your web page hint use line break?
// alert("Welcome to JS Land...\nHappy Coding!");


// Question 4: write a script to display following message in sequence?
// alert("Welcome to JS Land...");
// alert("Happy Coding!");


// Question 5: Generate the following meassage through browsers developer console?
// alert("Hello.. I can run JS through my web browser's console");


// Question 6: make use of alerts in your new/ existing html&css projects?
// alert("Hello! Welcome to my HTML & CSS project.");


// Question 7: answer is in index.html




/////////////////// CHAPTER 2  ////////////////////////////

// Question 1: declare a variable called username? 
// var username;


// Question 2: declare a variable called myname & assign to it a string that represents your full name ? 
// let myName = "Maria";

// Question 3: write a script to? 

// ///////////////Part A
// let message;

// ////////////Part B
// message = "Hello World";

// ////////////Part C
// alert(message);

// let message;
// message="Hello World";
// alert=(message);


// Question 4: write a script to save students bio data in js variables and show the data in alert boxes? 
// let studentName = `Maria Amin`;
// let studentAge = 20;

// alert(studentName);
// alert(studentAge);


// Question 5: write a script to display the following alert using one js variable?
// var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP" 
// alert(pizza);


// Question 6: declare a variable called email and assign to it a string that represents your email address?
// var email= "mariaamin0204@gmail.com";
// var message= "My email address is " + email;
// alert(message);


// Question 7: declare a variable called book & give it the value "a smarter way to learn javascript". display a following message in a display box?
// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn from the book " + book);


// Question 8:write a script to display this in browser through js?


// Question 9: store following string in a variable and show in alert and browser through JS?
// var myString = "store following string in a variable and show in alert and browser through JS";
// alert(myString);
// document.writeln(myString);



/////////////////// CHAPTER 3  ////////////////////////////

// Question 1: declare a variable called age & assign to it your age. show your age in an alert box?
// var age= 22;

// alert(" I am " + age + " years old");


// Question 2: declare & initialize a variable to keep track of how many times a visitor has visited-----------------------------site N times
// let visitCount = 15;
// alert(" You have visited this site " + visitCount + " times");


// Question 3: Declare a variable called birthyear & assign to it your birthyear show the following message your browser
// var birthYear = 2004;

// document.writeln("My birth year is " + birthYear + "<br>");
// document.writeln("Data type of my ddeclared variable is " + typeof(birthYear)); 


// Question 4:
// let visitorName = "Maria Amin";
// let productTitle = "T-shirt";
// let quantity = 5;
// let message = visitorName = " ordered " + quantity + " " + productTitle + "(s) on XYZ Cloting Store";
// console.log(message);



/////////////////// CHAPTER 4  ////////////////////////////

// Question 1:Declare 3 variable in one statement
// let firstName, lastName, age;


// Question 2: declare 5 legal & 5 illegal variable
// legal variable:
// 1. userName
// 2. $price
// 3. _internal
// 4. item_1
// 5. totalAmount

// illegal variable:
// 1. 1sTUser
// 2. user-name
// 3. var
// 4. username
// 5. total#


// Question 3:
// <h1>Rules for naming js variables</h1>
// <p>Variables must begin with a letter, $ or _. for example $name, _name or name </p>
// <p>Variable name are case sensitive </p>
// <p>Variable names should not be JS keywords </p> 


/////////////////// CHAPTER 5  ////////////////////////////


// Question 1:
// let num1 = 3;
// let num2 = 5;

// let sum = num1 + num2;

// alert("sum of " + num1 + " and " + num2 + " is " + sum);


// Question 4:
// var ticketPrice = 600;
// var numberOfTickets = 5 ;
// var totalCost = ticketPrice * numberOfTickets;

// console.log("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR");


// Question 5:
        // let num = prompt("Enter a number to generate its multiplication table:");

        // num = Number(num);

        
        // if (!isNaN(num) && num !== 0) {
        //     document.writein("<h2>Table of " + num + "</h2>");

        //     // 4. Use a loop to generate the table from 1 to 10
        //     for (let i = 1; i <= 10; i++) {
        //         document.writein(num + " x " + i + " = " + (num * i) + "<br>");
        //     }
        // } else {
        //     document.writein("Please refresh and enter a valid number.");
        // }
  

// Question 7:
// 1. Store information in variables
// let priceItem1 = 650;      // a. Price of item 1
// let priceItem2 = 100;      // b. Price of item 2
// let quantityItem1 = 3;     // c. Ordered quantity of item 1
// let quantityItem2 = 7;     // d. Ordered quantity of item 2
// let shippingCharges = 100; // Adding a standard shipping fee

// // 2. Calculate totals using math expressions
// let totalItem1 = priceItem1 * quantityItem1;
// let totalItem2 = priceItem2 * quantityItem2;
// let grandTotal = totalItem1 + totalItem2 + shippingCharges;

// // 3. Display the output
// console.log("Price of item 1 is " + priceItem1);
// console.log("Quantity of item 1 is " + quantityItem1);
// console.log("Price of item 2 is " + priceItem2);
// console.log("Quantity of item 2 is " + quantityItem2);
// console.log("Shipping Charges " + shippingCharges);
// console.log("\nTotal cost of your order is " + grandTotal);

// To display on a webpage, you could use:
// document.write("<h1>Shopping Cart</h1>");
// document.write("Total cost of your order is " + grandTotal);


// Question 8:
// 1. Store total marks and marks obtained in variables
// var totalMarks = 980;
// var marksObtained = 804;

// // 2. Compute the percentage
// // Formula: (Marks Obtained / Total Marks) * 100
// var percentage = (marksObtained / totalMarks) * 100;

// // 3. Show the result in the browser
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%");


// Question 9:
// Calculating total currency in a single expression
// let totalPKR = (10 * 104.80) + (25 * 28);

// console.log("Total Currency in PKR: " + totalPKR);


// Question 10:
// 1. Initialize a variable with some number
// let num = 10; 

// // 2. Perform all calculations in a single expression
// // Sequence: (Add 5) -> (Multiply by 10) -> (Divide by 2)
// let result = ((num + 5) * 10) / 2;

// // Output the result
// console.log("Initial Number:", num);
// console.log("Final Result:", result);


// Question 11:

// a. Store the current year in a variable
// const currentYear = 2026;

// // b. Store their birth year in a variable
// const birthYear = 2004;

// // c. Calculate their 2 possible ages based on the stored values
// // Age 1: If they have already had their birthday this year
// let age1 = currentYear - birthYear;

// // Age 2: If they haven't had their birthday yet this year
// let age2 = age1 - 1;

// // Output the result to the screen
// console.log("They are either " + age2 + " or " + age1 + " years old.");


// Question 12:
// a. Store a radius into a variable
// let radius = 10; 
// let pi = 3.142;

// // b. Calculate the circumference based on the radius
// // Formula: Circumference = 2 * pi * r
// let circumference = 2 * pi * radius;
// console.log("The circumference is " + circumference);

// // Calculate the area based on the radius
// // Formula: Area = pi * r^2
// let area = pi * (radius * radius);
// console.log("The area is " + area);



// Question 13:
// a. Store your favorite snack into a variable
// let favoriteSnack = "chocolate bars";

// // b. Store your current age into a variable
// let currentAge = 25;

// // c. Store a maximum age into a variable
// let maxAge = 80;

// // d. Store an estimated amount per day (as a number)
// let amountPerDay = 2;

// // e. Calculate how many you would eat total for the rest of your life
// let yearsRemaining = maxAge - currentAge;
// let amountPerYear = amountPerDay * 365;
// let totalNeeded = yearsRemaining * amountPerYear;

// // Output the result to the screen
// console.log(`You will need ${totalNeeded} ${favoriteSnack} to last you until the ripe old age of ${maxAge}.`);


/////////////////// CHAPTER 12-13  ////////////////////////////

// Question 1:
// Input variable
// let char = prompt("Enter a single character (number or letter):");

// // Get the ASCII code of the first character
// let asciiCode = char.charCodeAt(0);

// // Check logic using ASCII ranges
// if (asciiCode >= 48 && asciiCode <= 57) {
//     console.log("The input is a Number.");
// } 
// else if (asciiCode >= 65 && asciiCode <= 90) {
//     console.log("The input is an Uppercase Letter.");
// } 
// else if (asciiCode >= 97 && asciiCode <= 122) {
//     console.log("The input is a Lowercase Letter.");
// } 
// else {
//     console.log("The input is neither a number nor a standard English letter.");
// }

// Question 2:

// 1. Accept two integers from the user
// let num1 = parseInt(prompt("Enter the first integer:"));
// let num2 = parseInt(prompt("Enter the second integer:"));

// // 2. Compare the integers and display the result
// if (num1 > num2) {
//     console.log("The larger integer is: " + num1);
// } else if (num2 > num1) {
//     console.log("The larger integer is: " + num2);
// } else if (num1 === num2) {
//     console.log("Both integers are equal.");
// } else {
//     console.log("Please enter valid integers.");
// }


// Question 3:
// 1. Take input from the user and convert it to a number
// let number = parseFloat(prompt("Enter a number: "));

// // 2. Check the conditions
// if (number > 0) {
//     console.log("The number is positive.");
// } else if (number < 0) {
//     console.log("The number is negative.");
// } else {
//     console.log("The number is zero.");
// }

// Question 4:
// function isVowel(char) {
//     // 1. Convert to lowercase to handle 'A' and 'a' the same way
//     const lowerChar = char.toLowerCase();
    
//     // 2. Define our vowels
//     const vowels = ['a', 'e', 'i', 'o', 'u'];
    
//     // 3. Check if the character is in the list and return true/false
//     return vowels.includes(lowerChar);
// }

// // Example usage:
// console.log(isVowel("a")); // true
// console.log(isVowel("B")); // false
// console.log(isVowel("E")); // true


// Question 5:
// a. Store the correct password in a JS variable
// const originalPassword = "mySecretPassword123";

// // b. Ask the user to enter his/her password
// let userPassword = prompt("Please enter your password:");

// // c. Validate the two passwords
// if (!userPassword) {
//     // i. Check if user has entered a password
//     alert("Please enter your password");
// } else if (userPassword === originalPassword) {
//     // ii. Check if both passwords are the same
//     alert("Correct! The password you entered matches the original password");
// } else {
//     // Show "Incorrect password" otherwise
//     alert("Incorrect password");
// }


// Question 6:
// var greeting;
// var hour = 13;

// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }


/////////////////// CHAPTER 14-16  ////////////////////////////

// Question 1:
// let studentNames = [];


// Question 2:
// var studentNames = new Array();


// Question 3:
// var favoriteFruits = ["Apple" , "Banana" , "Mango" , "Orange"];


// Question 4:
// var numbers = [10, 20, 30, 40, 50];


// Question 5:
// var booleanArray = [true, false , true , false];
// console.log(booleanArray[0]);

// Question 6:
// var mixedArray = ["Apple" , 25 , true , "Orange" , 0.5];


// Question 7:
// const qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// // Assuming an HTML element with id="qualifications-list" exists
// const listElement = document.getElementById('qualifications-list');
// listElement.innerHTML += "Qualifications:<br>";

// for (let i = 0; i < qualifications.length; i++) {
//     listElement.innerHTML += (i + 1) + ") " + qualifications[i] + "<br>";
// }

// Question 8:
// 1. Array to store student names
// const studentNames = ["Michael", "John", "Tony"];

// // 2. Array to store scores of these students
// const studentScores = [320, 230, 480];

// // 3. Constant for total marks
// const totalMarks = 500;

// // Loop through the arrays to calculate and display results
// for (let i = 0; i < studentNames.length; i++) {
//     // Calculate percentage
//     let percentage = (studentScores[i] / totalMarks) * 100;

//     // Display the output in the required format
//     console.log(Score of ${studentNames[i]} is ${studentScores[i]}. Percentage: ${percentage}%);
// }


/////////////////// CHAPTER 17-20  ////////////////////////////



// Question 1:
// var multiArray = [];

// var multiArray = [[]];


// Question 2:
// int[][] matrix = {
//     {0, 1, 2, 3},
//     {1, 0, 1, 2},
//     {2, 1, 0, 1}
// };

// Question 3:
// for ( let i = 1; i <= 10; i++ ) {
//         console.log(i);
        
// }

// Question 4:
// 1. Take input from the user for the table number and length
// let number = parseInt(prompt("Enter the number for the multiplication table:"));
// let length = parseInt(prompt("Enter the length of the table:"));

// console.log(`--- Multiplication Table of ${number} ---`);

// // 2. Use a for loop to iterate from 1 up to the specified length
// for (let i = 1; i <= length; i++) {
//     let result = number * i;
//     // Display the result using template literals for clean formatting
//     console.log(`${number} x ${i} = ${result}`);
// }


// Question 5:
// 1. Define the array of fruits
// const fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// // 2. Use a standard for loop to iterate through the array
// for (let i = 0; i < fruits.length; i++) {
//     console.log(`Element at index ${i} is ${fruits[i]}`);
// }


// Question 6:
// a. Counting: 1, 2, ..., 15
// let counting = "";
// for (let i = 1; i <= 15; i++) {
//     counting += i + (i < 15 ? ", " : "");
// }
// console.log("a. Counting: " + counting);

// // b. Reverse counting: 10, 9, ..., 1
// let reverse = "";
// for (let i = 10; i >= 1; i--) {
//     reverse += i + (i > 1 ? ", " : "");
// }
// console.log("b. Reverse counting: " + reverse);

// // c. Even: 0, 2, ..., 20
// let even = "";
// for (let i = 0; i <= 20; i += 2) {
//     even += i + (i < 20 ? ", " : "");
// }
// console.log("c. Even: " + even);

// // d. Odd: 1, 3, ..., 19
// let odd = "";
// for (let i = 1; i <= 19; i += 2) {
//     odd += i + (i < 19 ? ", " : "");
// }
// console.log("d. Odd: " + odd);

// // e. Series: 2k, 4k, ..., 20k
// let seriesK = "";
// for (let i = 2; i <= 20; i += 2) {
//     seriesK += i + "k" + (i < 20 ? ", " : "");
// }
// console.log("e. Series: " + seriesK);
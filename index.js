// // 1
// let students = [];

// // 2.
// let studentNames = new Array();

// // 3. 
// let fruits = ["Apple", "Banana", "Mango"];

// // 4.
// let numbers = [10, 20, 30, 40, 50];

// // 5. 
// let isPassed = [true, false, true, true];

// // 6.
// let mixedArray = ["Ali", 25, true, "Karachi", 90.5];
// // 7.
// let qualifications = [
//     "SSC",
//     "HSC",
//     "BCS",
//     "BS",
//     "BCOM",
//     "MS",
//     "M. Phil.",
//     "PhD"
// ];

// document.write("<h2>Qualifications:</h2>");

// for (let i = 0; i < qualifications.length; i++) {
//     document.write((i + 1) + ") " + qualifications[i] + "<br>");
// }
// // 8

// var students = ["Michael", "John", "Tony"];
// var scores = [320, 230, 480];

// var totalMarks = 500;

// for (var i = 0; i < students.length; i++) {
//     var percentage = (scores[i] / totalMarks) * 100;

//     document.write(
//         "Score of " + students[i] + " is " + scores[i] +
//         ". Percentage: " + percentage + "%<br>"
//     );
// }


// 9

// var colors = ["Red", "Green", "Blue"];

// document.write("Initial Array: " + colors + "<br><br>");

// // a. Add color at the beginning
// var firstColor = prompt("Which color do you want to add at the beginning?");
// colors.unshift(firstColor);

// document.write("After adding at beginning: " + colors + "<br><br>");

// // b. Add color at the end
// var lastColor = prompt("Which color do you want to add at the end?");
// colors.push(lastColor);

// document.write("After adding at end: " + colors + "<br><br>");

// // c. Add two more colors at the beginning
// colors.unshift("Yellow", "Orange");

// document.write("After adding two colors: " + colors + "<br><br>");

// // d. Delete the first color
// colors.shift();

// document.write("After deleting first color: " + colors + "<br><br>");

// // e. Delete the last color
// colors.pop();

// document.write("After deleting last color: " + colors + "<br><br>");

// // f. Add color at desired index
// var index = parseInt(prompt("At which index do you want to add a color?"));
// var colorName = prompt("Enter color name:");

// if (Number.isInteger(index) && index >= 0 && index <= colors.length) {
//     colors.splice(index, 0, colorName);
//     document.write("Updated Array: " + colors);
// } else {
//     document.write("Invalid index!");
}

// 10
// var scores = [320, 230, 480, 120];

// document.write("Scores of Students: " + scores + "<br>");

// scores.sort(function(a, b) {
//     return a - b;
// });

// document.write("Ordered Scores of Students: " + scores);

// 11

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// var selectedCities = cities.slice(2, 5);

// document.write("Cities list:<br>");
// document.write(cities + "<br><br>");

// document.write("Selected cities list:<br>");
// document.write(selectedCities);


// 13

// var arr = ["This ", "is ", "my ", "cat"];

// var str = arr.join("");

// document.write(str);

// Create an array
// let myArray = [];

// // Store values one by one
// myArray.push("This");
// myArray.push("is");
// myArray.push("my");
// myArray.push("cat");

// // Display the array
// console.log(myArray);

// // Access values in order
// console.log(myArray.shift()); // This
// console.log(myArray.shift()); // is
// console.log(myArray.shift()); // my
// console.log(myArray.shift()); // cat
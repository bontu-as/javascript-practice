
// ==================================
// 1. SELECTING ELEMENTS
// ==================================

// Select by ID
let heading = document.getElementById("heading");

console.log(heading);


// Select by Class Name
let messages = document.getElementsByClassName("message");

console.log(messages);


// Select by Tag Name
let headings = document.getElementsByTagName("h2");

console.log(headings);


// querySelector (first matching element)
let firstMessage = document.querySelector(".message");

console.log(firstMessage);


// querySelectorAll (all matching elements)
let allMessages = document.querySelectorAll(".message");

console.log(allMessages);


// ==================================
// 2. CHANGING HTML CONTENT
// ==================================

// Change text using textContent
heading.textContent = "Welcome to JavaScript!";

// Change HTML using innerHTML
firstMessage.innerHTML = "<b>Learning DOM!</b>";

// Change second paragraph
messages[1].textContent = "JavaScript is interesting!";


// ==================================
// 3. CHANGING CSS
// ==================================

// Change heading color
heading.style.color = "brown";

// Change background color
heading.style.backgroundColor = "black";

// Change font size
heading.style.fontSize = "40px";

// Change text alignment
heading.style.textAlign = "center";


// ==================================
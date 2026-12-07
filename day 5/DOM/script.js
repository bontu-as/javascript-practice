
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
// Select HTML elements
let paragraphs = document.getElementsByClassName("message");

let changeBtn = document.getElementById("changeBtn");
let cssBtn = document.getElementById("cssBtn");
let resetBtn = document.getElementById("resetBtn");

// 1. getAttribute()
console.log(heading.getAttribute("id"));
console.log(paragraphs[0].getAttribute("class"));

// 2. setAttribute()
changeBtn.addEventListener("click", function() {
    heading.setAttribute("title", "This is the main heading");
});

// 3. hasAttribute()
cssBtn.addEventListener("click", function() {
    console.log(heading.hasAttribute("title"));
});

// 4. removeAttribute()
resetBtn.addEventListener("click", function() {
    heading.removeAttribute("title");
});

changeBtn.addEventListener("click", function() {

    changeBtn.setAttribute("title", "Content changed!");

    console.log(changeBtn.getAttribute("title"));

});

cssBtn.addEventListener("click", function() {

    if (cssBtn.hasAttribute("disabled")) {

        cssBtn.removeAttribute("disabled");

    } else {

        cssBtn.setAttribute("disabled", "");

    }

});


//  dom traversal 
let studentList = document.getElementById("studentList");


let student = document.querySelector(".student");
let parent = student.parentElement;

let parentBtn = document.getElementById("parentBtn");
 parentBtn.addEventListener("click", function() {
    console.log(parent.parentElement.textContent);
});

let firstBtn = document.getElementById("firstBtn");
firstBtn.addEventListener("click", function() {
    console.log(studentList.firstElementChild.textContent);
});

let lastBtn = document.getElementById("lastBtn");
lastBtn.addEventListener("click", function() {
    console.log(studentList.lastElementChild.textContent);
});
let nextBtn = document.getElementById("nextBtn");
nextBtn.addEventListener("click", function() {
    console.log(studentList.nextElementSibling.textContent);
});
let previousBtn = document.getElementById("previousBtn");
previousBtn.addEventListener("click", function() {
    console.log(studentList.previousElementSibling.textContent);
});
// console .log(studentList.children[1].textContent);
// console.log(studentList.firstElementChild.textContent);
// console.log(studentList.nextElementSibling.textContent);
// console.log(studentList.previousElementSibling.textContent);
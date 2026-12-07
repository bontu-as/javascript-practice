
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


changeBtn.addEventListener("click", function() {

    paragraphs[0].textContent = "Content changed!";
    paragraphs[0].style.color = "blue";
    paragraphs[0].style.fontSize = "20px";}
);

cssBtn.addEventListener("click", function() {
    paragraphs[1].style.backgroundColor = "pink";
paragraphs[1].style.fontWeight = "bold";
});

resetBtn.addEventListener("click", function() {
    paragraphs[0].textContent = "This is the first paragraph.";
    paragraphs[0].style.color = "black";
    paragraphs[0].style.fontSize = "16px";
});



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

// console .log(studentList.children[1].textContent);
// console.log(studentList.firstElementChild.textContent);
// console.log(studentList.nextElementSibling.textContent);
// console.log(studentList.previousElementSibling.textContent);




 // DOM Traversal

let studentList = document.getElementById("studentList");
let result = document.getElementById("result");

// Select the first student
let student = studentList.querySelector(".student");

// Parent button
let parentBtn = document.getElementById("parentBtn");

parentBtn.addEventListener("click", function() {
    result.textContent = "Parent: " + student.parentElement.tagName;
});

// First student button
let firstBtn = document.getElementById("firstBtn");

firstBtn.addEventListener("click", function() {
    result.textContent = "First Student: " + studentList.querySelector(".student").textContent;
});

// Last student button
let lastBtn = document.getElementById("lastBtn");

lastBtn.addEventListener("click", function() {
    result.textContent = "Last Student: " + studentList.lastElementChild.textContent;
});

// Next student button
let nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function() {
    let nextStudent = student.nextElementSibling;

    if (nextStudent) {
        result.textContent = "Next Student: " + nextStudent.textContent;
    } else {
        result.textContent = "There is no next student.";
    }
});

// Previous student button
let previousBtn = document.getElementById("previousBtn");

previousBtn.addEventListener("click", function() {
    let previousStudent = student.previousElementSibling;

    if (previousStudent && previousStudent.classList.contains("student")) {
        result.textContent = "Previous Student: " + previousStudent.textContent;
    } else {
        result.textContent = "There is no previous student.";
    }
});

let addCourseBtn = document.getElementById("addCourseBtn");
let courseModal = document.getElementById("courseModal");
let closeModalBtn = document.getElementById("closeModalBtn");
let courseForm = document.getElementById("courseForm");
let coursesList = document.getElementById("coursesList");

let courses = [];
let isEditing = false;
let editingCode = "";

function openCourseModal() {
    if (!isEditing) {
        courseForm.reset();
    }
    courseModal.classList.add("active");
}

function closeCourseModal() {
    courseModal.classList.remove("active");
    courseForm.reset();
    isEditing = false;
    editingCode = "";
}

addCourseBtn.addEventListener("click", openCourseModal);
closeModalBtn.addEventListener("click", closeCourseModal);

courseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let code = document.getElementById("courseCode").value.trim();
    let name = document.getElementById("courseName").value.trim();
    let credit = document.getElementById("courseCredit").value;
    let department = document.getElementById("courseDepartment").value;

    let duplicate = courses.find(function(course) {
        return course.code.toLowerCase() === code.toLowerCase() &&
            (!isEditing || course.code !== editingCode);
    });

    if (duplicate) {
        alert("Course code already exists!");
        return;
    }

    let course = {
        code: code,
        name: name,
        credit: credit,
        department: department
    };

    if (isEditing) {
        let index = courses.findIndex(function(item) {
            return item.code === editingCode;
        });

        if (index !== -1) {
            courses[index] = course;
        }
    } else {
        courses.push(course);
    }

    displayCourses();
    closeCourseModal();
});

function displayCourses() {
    coursesList.innerHTML = "";

    courses.forEach(function(course) {
        let row = document.createElement("tr");

        let codeCell = document.createElement("td");
        codeCell.textContent = course.code;

        let nameCell = document.createElement("td");
        nameCell.textContent = course.name;

        let creditCell = document.createElement("td");
        creditCell.textContent = course.credit;

        let departmentCell = document.createElement("td");
        departmentCell.textContent = course.department;

        let actionsCell = document.createElement("td");

        let editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function() {
            editCourse(course.code);
        });

        let deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteCourse(course.code);
        });

        actionsCell.appendChild(editButton);
        actionsCell.appendChild(document.createTextNode(" "));
        actionsCell.appendChild(deleteButton);

        row.appendChild(codeCell);
        row.appendChild(nameCell);
        row.appendChild(creditCell);
        row.appendChild(departmentCell);
        row.appendChild(actionsCell);

        coursesList.appendChild(row);
    });
}

function editCourse(code) {
    let course = courses.find(function(item) {
        return item.code === code;
    });

    if (!course) {
        return;
    }

    document.getElementById("courseCode").value = course.code;
    document.getElementById("courseName").value = course.name;
    document.getElementById("courseCredit").value = course.credit;
    document.getElementById("courseDepartment").value = course.department;

    isEditing = true;
    editingCode = code;
    courseModal.classList.add("active");
}

function deleteCourse(code) {
    if (!confirm("Are you sure you want to delete this course?")) {
        return;
    }

    courses = courses.filter(function(course) {
        return course.code !== code;
    });
    displayCourses();
}

function displayCurrentDate() {
    let today = new Date();
    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

displayCurrentDate();

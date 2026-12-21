
// 1. Select HTML elements
let addStudentBtn = document.getElementById("addStudentBtn");
let studentModal = document.getElementById("studentModal");
let closeModalBtn = document.getElementById("closeModalBtn");
let studentForm = document.getElementById("studentForm");
let studentList = document.getElementById("studentList");
let searchStudent = document.getElementById("searchStudent");

// 2. Store student records
let students = [];
let isEditing = false;


// 3. Open modal
addStudentBtn.addEventListener("click", function() {
    studentForm.reset();
    isEditing = false;
    studentModal.classList.add("active");
});


// 4. Close modal
closeModalBtn.addEventListener("click", function() {
    studentModal.classList.remove("active");
});


// 5. Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let id = document.getElementById("studentId").value.trim();
    let name = document.getElementById("studentName").value.trim();
    let email = document.getElementById("studentEmail").value.trim();
    let gender = document.getElementById("studentGender").value;
    let department = document.getElementById("studentDepartment").value;
    let year = document.getElementById("studentYear").value;

    let student = {
        id: id,
        name: name,
        email: email,
        gender: gender,
        department: department,
        year: year
    };

    if (isEditing) {

        let index = students.findIndex(function(s) {
            return s.id === id;
        });

        if (index !== -1) {
            students[index] = student;
        }

        isEditing = false;

    } else {

        let existingStudent = students.find(function(s) {
            return s.id === id;
        });

        if (existingStudent) {
            alert("Student ID already exists!");
            return;
        }

        students.push(student);
    }

    displayStudents();

    studentForm.reset();
    studentModal.classList.remove("active");

});


// 6. Display and search students
function displayStudents() {

    studentList.innerHTML = "";

    let searchValue = searchStudent.value.toLowerCase().trim();

    let filteredStudents = students.filter(function(student) {

        return (
            student.id.toLowerCase().includes(searchValue) ||
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue)
        );

    });

    filteredStudents.forEach(function(student) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.department}</td>
            <td>${student.year}</td>
            <td>${student.gender}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="editStudent('${student.id}')">Edit</button>
                <button onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;

        studentList.appendChild(row);

    });

}


// 7. Search while typing
searchStudent.addEventListener("input", function() {
    displayStudents();
});


// 8. Delete student
function deleteStudent(id) {

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.id !== id;
        });

        displayStudents();
    }
}


// 9. Edit student
function editStudent(id) {

    let student = students.find(function(student) {
        return student.id === id;
    });

    if (student) {

        document.getElementById("studentId").value = student.id;
        document.getElementById("studentName").value = student.name;
        document.getElementById("studentEmail").value = student.email;
        document.getElementById("studentGender").value = student.gender;
        document.getElementById("studentDepartment").value = student.department;
        document.getElementById("studentYear").value = student.year;

        isEditing = true;
        studentModal.classList.add("active");
    }
}


// 10. Display current date
function displayCurrentDate() {

    const today = new Date();

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

displayCurrentDate();


// ======================================
// 1. VARIABLES, DATA TYPES, ARRAYS & OBJECTS
// ======================================

const students = [
    {
        id: 1,
        name: "Bontu",
        age: 21,
        department: "Software Engineering",
        scores: [85, 90, 78]
    },
    {
        id: 2,
        name: "Fenet",
        age: 22,
        department: "Computer Science",
        scores: [75, 80, 88]
    },
    {
        id: 3,
        name: "Tolera",
        age: 23,
        department: "Software Engineering",
        scores: [60, 55, 70]
    },
    {
        id: 4,
        name: "Abenezer",
        age: 21,
        department: "Information Technology",
        scores: [90, 95, 92]
    },
    {
        id: 5,
        name: "Abeni",
        age: 22,
        department: "Software Engineering",
        scores: [45, 50, 55]
    }
];

// ======================================
// 2. OPERATORS & CONDITIONAL STATEMENTS
// ======================================

function calculateAverage(scores) {
    const total = scores[0] + scores[1] + scores[2];
    return total / scores.length;
}

function calculateGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}

function checkStatus(average) {
    if (average >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// ======================================
// 3. FUNCTIONS & LOOPS
// ======================================

function displayAllStudents() {
    console.log("\n===== ALL STUDENTS =====");

    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const average = calculateAverage(student.scores);

        console.log(`ID: ${student.id}`);
        console.log(`Name: ${student.name}`);
        console.log(`Department: ${student.department}`);
        console.log(`Average: ${average.toFixed(2)}`);
        console.log(`Grade: ${calculateGrade(average)}`);
        console.log(`Status: ${checkStatus(average)}`);
        console.log("----------------------");
    }
}

// ======================================
// 4. ADD A NEW STUDENT
// ======================================

function addStudent(id, name, age, department, scores) {
    const newStudent = {
        id: id,
        name: name,
        age: age,
        department: department,
        scores: scores
    };

    students.push(newStudent);

    console.log(`${name} added successfully!`);
}

// ======================================
// 5. SEARCH FOR A STUDENT
// ======================================

function searchStudent(name) {
    const student = students.find(
        student => student.name.toLowerCase() === name.toLowerCase()
    );

    if (student) {
        console.log("Student found:", student);
    } else {
        console.log("Student not found!");
    }
}

// ======================================
// 6. ARRAY METHODS
// ======================================

// Filter students who passed
function displayPassedStudents() {
    const passedStudents = students.filter(student =>
        calculateAverage(student.scores) >= 50
    );

    console.log("\n===== PASSED STUDENTS =====");
    console.log(passedStudents);
}

// Display only student names using map
function displayStudentNames() {
    const names = students.map(student => student.name);

    console.log("\n===== STUDENT NAMES =====");
    console.log(names);
}

// Calculate class average using reduce
function calculateClassAverage() {
    const total = students.reduce((sum, student) => {
        return sum + calculateAverage(student.scores);
    }, 0);

    const classAverage = total / students.length;

    console.log("Class Average:", classAverage.toFixed(2));
}

// Sort students by average score
function sortStudents() {
    const sortedStudents = [...students].sort((a, b) => {
        return calculateAverage(b.scores) -
               calculateAverage(a.scores);
    });

    console.log("\n===== TOP PERFORMING STUDENTS =====");
    console.log(sortedStudents);
}

// ======================================
// 7. FIND THE TOP STUDENT
// ======================================

function findTopStudent() {
    const topStudent = students.reduce((top, current) => {
        return calculateAverage(current.scores) >
               calculateAverage(top.scores)
            ? current
            : top;
    });

    console.log("Top Student:", topStudent.name);
}

// ======================================
// 8. SWITCH STATEMENTS & MENU
// ======================================

function showMenu() {
    console.log(`
===== STUDENT MANAGEMENT SYSTEM =====

1. Display All Students
2. Add Student
3. Search Student
4. Display Passed Students
5. Display Student Names
6. Calculate Class Average
7. Sort Students
8. Find Top Student
9. Exit

======================================
`);
}

function selectOption(option) {
    switch (option) {
        case 1:
            displayAllStudents();
            break;

        case 2:
            addStudent(
                6,
                "Miki",
                22,
                "Software Engineering",
                [80, 85, 90]
            );
            break;

        case 3:
            searchStudent("Bontu");
            break;

        case 4:
            displayPassedStudents();
            break;

        case 5:
            displayStudentNames();
            break;

        case 6:
            calculateClassAverage();
            break;

        case 7:
            sortStudents();
            break;

        case 8:
            findTopStudent();
            break;

        case 9:
            console.log("Thank you for using the system!");
            break;

        default:
            console.log("Invalid option!");
    }
}

// ======================================
// 9. RUN THE APPLICATION
// ======================================

showMenu();

// Change this number to test different options
selectOption(1);

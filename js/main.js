// Student Class
class Student {
  // Private Fields
  #name;
  #subject1;
  #subject2;
  #subject3;
  #attendance;

  constructor(name, subject1, subject2, subject3, attendance) {
    this.#name = name;

    this.subject1 = subject1;
    this.subject2 = subject2;
    this.subject3 = subject3;
    this.attendance = attendance;
  }

  // Setters
  set subject1(value) {
    if (value === "") {
      throw new Error("Please enter Subject 1 grade.");
    }

    if (!Number.isFinite(Number(value)) || value < 0 || value > 100) {
      throw new Error("Subject 1 grade must be between 0 and 100.");
    }

    this.#subject1 = Number(value);
  }

  set subject2(value) {
    if (value === "") {
      throw new Error("Please enter Subject 2 grade.");
    }

    if (!Number.isFinite(Number(value)) || value < 0 || value > 100) {
      throw new Error("Subject 2 grade must be between 0 and 100.");
    }

    this.#subject2 = Number(value);
  }

  set subject3(value) {
    if (value === "") {
      throw new Error("Please enter Subject 3 grade.");
    }

    if (!Number.isFinite(Number(value)) || value < 0 || value > 100) {
      throw new Error("Subject 3 grade must be between 0 and 100.");
    }

    this.#subject3 = Number(value);
  }

  set attendance(value) {
    if (value === "") {
      throw new Error("Please enter attendance percentage.");
    }

    if (!Number.isFinite(Number(value)) || value < 0 || value > 100) {
      throw new Error("Attendance must be between 0 and 100.");
    }

    this.#attendance = Number(value);
  }
  // Getters
  get name() {
    return this.#name;
  }

  get subject1() {
    return this.#subject1;
  }

  get subject2() {
    return this.#subject2;
  }

  get subject3() {
    return this.#subject3;
  }

  get attendance() {
    return this.#attendance;
  }

  // Calculate Average
  get average() {
    return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
  }
}

// Students Array
let studentsList = [];

// Get HTML Elements
let studentName = document.getElementById("studentName");
let subject1 = document.getElementById("subject1");
let subject2 = document.getElementById("subject2");
let subject3 = document.getElementById("subject3");
let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");
let mercyCommittee = document.getElementById("mercyCommittee");

let errorMessage = document.getElementById("errorMessage");
let studentsContainer = document.getElementById("studentsList");
let finalReport = document.getElementById("finalReport");

// Add Student Button
addStudent.onclick = function () {
  try {
    errorMessage.innerHTML = "";

    if (studentName.value.trim() === "") {
      throw new Error("Please enter student name");
    }

    // Create New Student
    let student = new Student(
      studentName.value.trim(),
      subject1.value,
      subject2.value,
      subject3.value,
      attendance.value,
    );

    // Add Student To Array
    studentsList.push(student);

    // Display Student
    studentsContainer.innerHTML += `
            <div class="alert alert-light border mt-2">
                Student Name: ${student.name}
                <br>
                Average: ${student.average.toFixed(2)}
            </div>
        `;

    // Clear Inputs
    studentName.value = "";
    subject1.value = "";
    subject2.value = "";
    subject3.value = "";
    attendance.value = "";
  } catch (error) {
    errorMessage.innerHTML = error.message;
  }
};

// Mercy Committee Button
mercyCommittee.onclick = function () {
  errorMessage.innerHTML = "";

  // Filter Students
  let strugglingStudents = studentsList.filter(function (student) {
    return student.average >= 40 && student.average <= 49;
  });

  // Map: Add 5 Marks
  let newAverages = strugglingStudents.map(function (student) {
    return student.average + 5;
  });

  // Reduce: Calculate General Average
  let total = newAverages.reduce(function (sum, average) {
    return sum + average;
  }, 0);

  let generalAverage = 0;

  if (strugglingStudents.length > 0) {
    generalAverage = total / strugglingStudents.length;
  }

  // Display Final Report
  if (strugglingStudents.length === 0) {
    finalReport.innerHTML = `
            <div class="alert alert-info">
                No struggling students found.
            </div>
        `;
  } else {
    let names = strugglingStudents.map(function (student) {
      return `<li>${student.name} - New Average: ${(student.average + 5).toFixed(2)}</li>`;
    });

    finalReport.innerHTML = `
            <div class="alert alert-success">
                <h4>Mercy Committee Report</h4>

                <p>Number of Students: ${strugglingStudents.length}</p>

                <p>Students Names:</p>

                <ul>
                    ${names.join("")}
                </ul>

                <p>General Average After Mercy: ${generalAverage.toFixed(2)}</p>
            </div>
        `;
  }
};

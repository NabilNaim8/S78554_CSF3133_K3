/* Errors found in the original code (line numbers refer to the given code)
Error 1  (grade.js, Line 5):    name = "" assigns a value; use == to compare.
Error 2  (grade.js, Line 9):    isNan should be isNaN.
Error 3  (grade.js, Line 14):   && should be ||, because a mark cannot be below 0 and above 100 at once.
Error 4  (grade.js, Line 28):   getElementByID should be getElementById.
Error 5  (grade.js, Line 30):   style.colour should be style.color.
Error 6  (grade.js, Line 31):   return true reloads the page and the result disappears; return false.
Error 7 (grade.js, Line 38):   loop starts at i = 1 and skips grade A; start at i = 0.
Error 8 (grade.js, Line 42):   innerHtml should be innerHTML.*/

// Validate the input, then show the grade
function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let mark = document.forms["gradeForm"]["mark"].value;

  if (name.trim() == "") {
    alert("Name must be filled out.");
    return false;
  }
  // New: empty mark check (must come before isNaN, since isNaN("") is false)
  if (mark.trim() == "") {
    alert("Mark field cannot be empty.");
    return false;
  }
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }
  mark = parseInt(mark);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // New: each grade also sets its own colour
  let grade, color;
  if (mark >= 80) {
    grade = "A";
    color = "green";
  } else if (mark >= 65) {
    grade = "B";
    color = "green";
  } else if (mark >= 50) {
    grade = "C";
    color = "orange";
  } else {
    grade = "F";
    color = "red";
  }

  let result = document.getElementById("result");
  result.innerHTML = name + " got grade " + grade;
  result.style.color = color;

  // New: show when the grade was checked
  document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

  return false;
}

// New: put a random whole number from 0 to 100 into the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// Build the grade table with a loop
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}
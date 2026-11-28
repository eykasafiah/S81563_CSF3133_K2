// Error 1 (grade.html, Line 8): onsubmit missing "return", causing page reload and clearing result.
// Error 2 (grade.html, Line 18): onclick="showtable()" had wrong casing; should be showTable().
// Error 3 (grade.html, Line 20): <script src="grades.js"> had wrong filename; should be grade.js.
// Error 4 (grade.js, Line 2-3): Missing "=" when declaring name and mark variables.
// Error 5 (grade.js, Line 4): Used "=" instead of "===" to check empty name.
// Error 6 (grade.js, Line 7): isNan() has wrong capitalization; should be isNaN().
// Error 7 (grade.js, Line 14): Used "&&" instead of "||" for mark range check.
// Error 8 (grade.js, Line 23-26): Missing ")" in condition, semicolon, and "=" for grade "F".
// Error 9 (grade.js, Line 28-30): getElementByID typo, missing "+", and style.colour instead of style.color.
// Error 10 (grade.js, Line 38 & 43): Loop started at 1 instead of 0, and innerHtml had wrong capitalization.

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markText = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  if (markText === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  if (isNaN(markText)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  let mark = parseInt(markText, 10);

  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  let resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();
  return false;
}

function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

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
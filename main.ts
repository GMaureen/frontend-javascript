// 1. Create a Student interface
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

// 2. Create two student objects
const student1: Student = {
  firstName: "Maureen",
  lastName: "Mokgele",
  age: 28,
  location: "Randburg" // updated location
};

const student2: Student = {
  firstName: "Amira",
  lastName: "Mokgele",
  age: 2,
  location: "Manthe"
};

// 3. Put them in an array
const studentsList: Student[] = [student1, student2];

// 4. Render a table in the browser
const table = document.createElement("table");
table.border = "1"; // optional: makes table visible

// Create header row
const headerRow = document.createElement("tr");
["First Name", "Location"].forEach(headerText => {
  const th = document.createElement("th");
  th.textContent = headerText;
  headerRow.appendChild(th);
});
table.appendChild(headerRow);

// Create rows for each student
studentsList.forEach(student => {
  const row = document.createElement("tr");

  const firstNameCell = document.createElement("td");
  firstNameCell.textContent = student.firstName;
  row.appendChild(firstNameCell);

  const locationCell = document.createElement("td");
  locationCell.textContent = student.location;
  row.appendChild(locationCell);

  table.appendChild(row);
});

// Add table to the page
document.body.appendChild(table);
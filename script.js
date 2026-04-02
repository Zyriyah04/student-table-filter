const students = [
  { name: 'Alice', major: 'CS', gpa: 3.8 },
  { name: 'Brian', major: 'Math', gpa: 3.4 },
  { name: 'Cindy', major: 'IT', gpa: 3.9 },
  { name: 'David', major: 'CS', gpa: 3.2 }
];

function renderTable(data) {
  const tbody = document.querySelector('#studentTable tbody');
  tbody.innerHTML = '';

  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.major}</td>
        <td>${student.gpa}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function filterStudents() {
  const value = document.getElementById('search').value.toLowerCase();
  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(value)
  );
  renderTable(filtered);
}
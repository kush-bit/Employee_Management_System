const API_URL = "http://127.0.0.1:8000/api";

// Load departments
async function loadDepartments() {

    const response = await fetch(
        `${API_URL}/departments/`
    );

    const departments = await response.json();

    let dropdown =
        document.getElementById("department");

    departments.forEach(function (department) {

        dropdown.innerHTML += `
            <option value="${department.id}">
                ${department.name}
            </option>
        `;
    });
}


// Load employees

async function loadEmployees() {

    const response = await fetch(
        `${API_URL}/employees/`
    );

    const employees = await response.json();

    let table =
        document.getElementById("employeeTable");

    table.innerHTML = "";

    employees.forEach(function (employee) {

        table.innerHTML += `
            <tr>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.salary}</td>
                <td>${employee.joining_date}</td>
                <td>${employee.department}</td>

                <td>

                    <button onclick="editEmployee(
                        ${employee.id},
                        '${employee.name}',
                        '${employee.email}',
                        ${employee.salary},
                        '${employee.joining_date}'
                    )">
                        Edit
                    </button>

                    <button onclick="deleteEmployee(${employee.id})">
                        Delete
                    </button>

                </td>
            </tr>
        `;
    });
}


// Add employee
async function addEmployee() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let salary =
        document.getElementById("salary").value;

    let joining_date =
        document.getElementById("joining_date").value;

    let department_id =
        document.getElementById("department").value;

    const response = await fetch(
        `${API_URL}/employees/add/`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                salary: salary,
                joining_date: joining_date,
                department_id: department_id
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    loadEmployees();
}


// Delete employee
async function deleteEmployee(id) {

    let confirmDelete =
        confirm("Delete this employee?");

    if (confirmDelete) {

        await fetch(
            `${API_URL}/employees/delete/${id}/`,
            {
                method: "DELETE"
            }
        );

        loadEmployees();
    }
}



let editingEmployeeId = null;


function editEmployee(
    id,
    name,
    email,
    salary,
    joining_date
) {

    editingEmployeeId = id;

    document.getElementById("name").value =
        name;

    document.getElementById("email").value =
        email;

    document.getElementById("salary").value =
        salary;

    document.getElementById("joining_date").value =
        joining_date;
}


async function updateEmployee() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let salary =
        document.getElementById("salary").value;

    let joining_date =
        document.getElementById("joining_date").value;

    let department_id =
        document.getElementById("department").value;

    await fetch(
        `${API_URL}/employees/update/${editingEmployeeId}/`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                salary,
                joining_date,
                department_id
            })
        }
    );

    alert("Employee updated");

    loadEmployees();
}






loadDepartments();
loadEmployees();



document
    .getElementById("searchInput")
    .addEventListener("keyup", function () {

        let searchValue =
            this.value.toLowerCase();

        let rows =
            document.querySelectorAll(
                "#employeeTable tr"
            );

        rows.forEach(function (row) {

            let employeeName =
                row.children[0]
                    .innerText
                    .toLowerCase();

            if (
                employeeName.includes(searchValue)
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
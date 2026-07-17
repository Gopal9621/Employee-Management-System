// ======================================
// Employee Management System
// ======================================

// Load employees from Local Storage
let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Variable to store editing employee ID
let editEmployeeId = null;

// Form Elements
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");

const searchInput = document.getElementById("search");
const departmentFilter = document.getElementById("departmentFilter");

// (Optional) Sort dropdown
const sortEmployee = document.getElementById("sortEmployee");

// Dashboard Elements
const totalEmployee = document.getElementById("totalEmployee");
const totalDepartment = document.getElementById("totalDepartment");
const averageSalary = document.getElementById("averageSalary");

// ======================================
// Save Employees
// ======================================
function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// ======================================
// Dashboard Update
// ======================================
function updateDashboard() {

    totalEmployee.textContent = employees.length;

    const departments = [...new Set(employees.map(emp => emp.department))];

    totalDepartment.textContent = departments.length;

    if (employees.length === 0) {

        averageSalary.textContent = "0";

        return;

    }

    const totalSalary = employees.reduce((sum, emp) => {

        return sum + Number(emp.salary);

    }, 0);

    averageSalary.textContent =
        Math.round(totalSalary / employees.length);

}

// ======================================
// Display Employees
// ======================================
function displayEmployees(employeeList = employees) {

    employeeTable.innerHTML = "";

    if (employeeList.length === 0) {

        employeeTable.innerHTML = `
        <tr>
            <td colspan="7">
                No Employee Found
            </td>
        </tr>`;

        updateDashboard();

        return;

    }

    employeeList.forEach((emp) => {

        employeeTable.innerHTML += `

        <tr>

            <td>${emp.id}</td>

            <td>${emp.name}</td>

            <td>${emp.email}</td>

            <td>${emp.department}</td>

            <td>${emp.position}</td>

            <td>₹${Number(emp.salary).toLocaleString()}</td>

            <td>

                <button
                    class="editBtn"
                    onclick="editEmployee(${emp.id})">

                    Edit

                </button>

                <button
                    class="deleteBtn"
                    onclick="deleteEmployee(${emp.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

    updateDashboard();

}


// ======================================
// Add / Update Employee
// ======================================

employeeForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const position = document.getElementById("position").value.trim();
    const salary = document.getElementById("salary").value;

    // Validation
    if (
        name === "" ||
        email === "" ||
        department === "" ||
        position === "" ||
        salary === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (Number(salary) <= 0) {
        alert("Salary must be greater than 0.");
        return;
    }

    // ==========================
    // UPDATE Employee
    // ==========================
    if (editEmployeeId !== null) {

        const index = employees.findIndex(emp => emp.id === editEmployeeId);

        if (index !== -1) {

            employees[index] = {
                id: editEmployeeId,
                name,
                email,
                department,
                position,
                salary: Number(salary)
            };

        }

        editEmployeeId = null;

    }

    // ==========================
    // ADD Employee
    // ==========================
    else {

        employees.push({

            id: Date.now(),

            name,

            email,

            department,

            position,

            salary: Number(salary)

        });

    }

    saveEmployees();

    displayEmployees();

    employeeForm.reset();

});

// ======================================
// Edit Employee
// ======================================

function editEmployee(id) {

    const employee = employees.find(emp => emp.id === id);

    if (!employee) return;

    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("position").value = employee.position;
    document.getElementById("salary").value = employee.salary;

    editEmployeeId = id;

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ======================================
// Delete Employee
// ======================================

function deleteEmployee(id) {

    const confirmDelete = confirm("Are you sure you want to delete this employee?");

    if (!confirmDelete) return;

    employees = employees.filter(emp => emp.id !== id);

    saveEmployees();

    applyFilters();

}

// ======================================
// Search + Filter + Sort
// ======================================

function applyFilters() {

    let filteredEmployees = [...employees];

    // Search by Name
    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText !== "") {

        filteredEmployees = filteredEmployees.filter(emp =>
            emp.name.toLowerCase().includes(searchText)
        );

    }

    // Department Filter
    const department = departmentFilter.value;

    if (department !== "") {

        filteredEmployees = filteredEmployees.filter(emp =>
            emp.department === department
        );

    }

    // Sort (Optional)
    if (sortEmployee) {

        switch (sortEmployee.value) {

            case "nameAsc":

                filteredEmployees.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );

                break;

            case "nameDesc":

                filteredEmployees.sort((a, b) =>
                    b.name.localeCompare(a.name)
                );

                break;

            case "salaryLow":

                filteredEmployees.sort((a, b) =>
                    a.salary - b.salary
                );

                break;

            case "salaryHigh":

                filteredEmployees.sort((a, b) =>
                    b.salary - a.salary
                );

                break;

        }

    }

    displayEmployees(filteredEmployees);

}

// ======================================
// Search Event
// ======================================

searchInput.addEventListener("keyup", applyFilters);

// ======================================
// Department Filter Event
// ======================================

departmentFilter.addEventListener("change", applyFilters);

// ======================================
// Sort Event (Optional)
// ======================================

if (sortEmployee) {

    sortEmployee.addEventListener("change", applyFilters);

}

// ======================================
// Sample Data (Only First Time)
// ======================================

if (employees.length === 0) {

    employees = [

        {
            id: 1001,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            department: "IT",
            position: "Frontend Developer",
            salary: 55000
        },

        {
            id: 1002,
            name: "Priya Singh",
            email: "priya@gmail.com",
            department: "HR",
            position: "HR Manager",
            salary: 48000
        },

        {
            id: 1003,
            name: "Amit Kumar",
            email: "amit@gmail.com",
            department: "Finance",
            position: "Accountant",
            salary: 62000
        }

    ];

    saveEmployees();

}

// ======================================
// Reset Form
// ======================================

employeeForm.addEventListener("reset", function () {

    editEmployeeId = null;

    setTimeout(() => {

        document.getElementById("name").focus();

    }, 100);

});

// ======================================
// Initial Load
// ======================================

displayEmployees();

applyFilters();

updateDashboard();

// ======================================
// Console Message
// ======================================

console.log("Employee Management System Loaded Successfully.");
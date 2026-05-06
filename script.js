let employees = [];
let id = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");
const emptyMsg = document.getElementById("emptyMsg");

addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = ageInput.value.trim();

    // Validation
    if (!name || !profession || !age) {
        message.textContent = "Error : Please Make sure All the fields are filled before adding in an employee !";
        message.className = "error";
        return;
    }

    // Add employee
    const newEmployee = {
        id: id++,
        name,
        profession,
        age: Number(age)
    };

    employees.push(newEmployee);

    message.textContent = "Success: Employee Added!";
    message.className = "success";

    // Clear inputs
    nameInput.value = "";
    professionInput.value = "";
    ageInput.value = "";

    renderEmployees();
});

function renderEmployees() {
    employeeList.innerHTML = "";

    if (employees.length === 0) {
        emptyMsg.style.display = "block";
        return;
    } else {
        emptyMsg.style.display = "none";
    }

    employees.forEach((emp, index) => {
        const div = document.createElement("div");
        div.classList.add("employee-card");

        div.innerHTML = `
      <div class="employee-info">
        <span>${index + 1}.</span>
        <span>Name: ${emp.name}</span>
        <span>Profession: ${emp.profession}</span>
        <span>Age: ${emp.age}</span>
      </div>
      <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
        Delete User
      </button>
    `;

        employeeList.appendChild(div);
    });
}

function deleteEmployee(empId) {
    employees = employees.filter(emp => emp.id !== empId);
    renderEmployees();
}
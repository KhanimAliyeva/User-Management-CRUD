let users = [
  { id: 1, name: "John Doe", email: "john@mail.com", age: 25, role: "Student" },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@mail.com",
    age: 30,
    role: "Teacher",
  },
];

let currentEditId = null;
const logoutBtn = document.getElementById("logoutBtn");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");
const tbody = document.querySelector("#userTableBody");
const nameInput = document.getElementById("userName");
const emailInput = document.getElementById("userEmail");
const ageInput = document.getElementById("userAge");
const roleSelect = document.getElementById("userRole");
const saveUserBtn = document.getElementById("saveUserBtn");

function renderTable(userList) {
  tbody.innerHTML = "";

  userList.forEach((user, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>${user.role}</td>
        <td>
            <button class="btn btn-primary btn-sm edit-btn" data-id="${
              user.id
            }" style="margin:5px">Edit</button>
            <button class="btn btn-danger btn-sm delete-btn" data-id="${
              user.id
            }">Delete</button>
        </td>
    `;

    tbody.appendChild(tr);
  });

  attachDeleteEvents();
  attachEditEvents();
}

renderTable(users);

saveUserBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const age = Number(ageInput.value);
  const role = roleSelect.value;

  if (name === "") {
    Swal.fire("Error", "Name is required!", "error");
    return;
  }
  if (!email.includes("@")) {
    Swal.fire("Error", "Invalid email format!", "error");
    return;
  }
  if (age <= 0 || isNaN(age)) {
    Swal.fire("Error", "Age must be positive!", "error");
    return;
  }

  if (currentEditId !== null) {
    let user = users.find((u) => u.id === currentEditId);

    user.name = name;
    user.email = email;
    user.age = age;
    user.role = role;

    Swal.fire("Updated!", "User updated successfully.", "success");

    currentEditId = null;
    saveUserBtn.textContent = "Save";
    document.getElementById("modalTitle").textContent = "Add User";
  } else {
    const newUser = {
      id: Date.now(),
      name,
      email,
      age,
      role,
    };

    users.push(newUser);
    saveUsers();

    Swal.fire("Added!", "User added successfully.", "success");
  }

  renderTable(users);

  nameInput.value = "";
  emailInput.value = "";
  ageInput.value = "";
  roleSelect.value = "Student";

  $("#userModal").modal("hide");
});

function attachEditEvents() {
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = Number(this.getAttribute("data-id"));
      const user = users.find((u) => u.id === id);

      currentEditId = id;

      nameInput.value = user.name;
      emailInput.value = user.email;
      ageInput.value = user.age;
      roleSelect.value = user.role;

      document.getElementById("modalTitle").textContent = "Edit User";
      saveUserBtn.textContent = "Save Changes";

      saveUsers();
      $("#userModal").modal("show");

    });
  });
}

function attachDeleteEvents() {
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = Number(this.getAttribute("data-id"));

      Swal.fire({
        title: "Are you sure?",
        text: "This user will be deleted.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel",
      }).then((res) => {
        if (res.isConfirmed) {
          users = users.filter((u) => u.id !== id);
          renderTable(users);

          Swal.fire("Deleted!", "User removed.", "success");
          saveUsers();
        }
      });
    });
  });
}

//Search By Name
searchInput.addEventListener("input", function () {
  const value = searchInput.value.toLowerCase().trim();

  if (value === "") {
    renderTable(users);
    return;
  }

  const filtered = users.filter(
    (user) =>
      user.name.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value)
  );

  renderTable(filtered);
});

//Filter Dropdown
sortSelect.addEventListener("change", function () {
  const option = sortSelect.value;
  let sortedUsers = [...users];

  switch (option) {
    case "name-asc":
      sortedUsers.sort((a, b) =>
        a.name.toLowerCase().localeCompare(b.name.toLowerCase())
      );
      break;

    case "name-desc":
      sortedUsers.sort((a, b) =>
        b.name.toLowerCase().localeCompare(a.name.toLowerCase())
      );
      break;

    case "age-asc":
      sortedUsers.sort((a, b) => a.age - b.age);
      break;

    case "age-desc":
      sortedUsers.sort((a, b) => b.age - a.age);
      break;

    default:
      sortedUsers = [...users];
  }

  renderTable(sortedUsers);
});

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
});

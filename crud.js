// Load data from localStorage if available
let data = JSON.parse(localStorage.getItem("crudData")) || [
  { id: 1, name: "satya", email: "satya@gmail.com" }
];

// Save to localStorage
function saveData() {
  localStorage.setItem("crudData", JSON.stringify(data));
}

// Read and render data
function readAll(filteredData = data) {
  var tbdata = document.querySelector(".table_data");
  var elements = "";
  filteredData.forEach(d => {
    elements += `<tr>
      <td>${d.name}</td>
      <td>${d.email}</td>
      <td>
          <button onclick="edit(${d.id})">Update</button>
          <button onclick="delet(${d.id})">Delete</button>
      </td>
    </tr>`;
  });
  tbdata.innerHTML = elements;
}

// Show create form
function createForm() {
  document.querySelector(".create_form").style.display = "block";
  document.querySelector(".addbtn").style.display = "none";
}

// Add new record
function add() {
  var name = document.querySelector(".name").value.trim();
  var email = document.querySelector(".email").value.trim();

  if (name === "" || email === "") {
    showMessage("Name and Email are required!", "error");
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    showMessage("Enter a valid email address!", "error");
    return;
  }

  var newId = data.length ? data[data.length - 1].id + 1 : 1;
  data.push({ id: newId, name, email });
  saveData();

  document.querySelector(".create_form").style.display = "none";
  document.querySelector(".addbtn").style.display = "block";
  readAll();
  showMessage("Record added successfully!", "success");
}

// Edit record
function edit(id) {
  document.querySelector(".update_form").style.display = "block";
  document.querySelector(".addbtn").style.display = "none";

  var updateObj = data.find(f => f.id === id);
  document.querySelector(".update_id").value = updateObj.id;
  document.querySelector('.uname').value = updateObj.name;
  document.querySelector('.uemail').value = updateObj.email;
}

// Update record
function update() {
  var id = parseInt(document.querySelector(".update_id").value);
  var name = document.querySelector('.uname').value.trim();
  var email = document.querySelector('.uemail').value.trim();

  if (name === "" || email === "") {
    showMessage("Name and Email are required!", "error");
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    showMessage("Enter a valid email address!", "error");
    return;
  }

  var index = data.findIndex(f => f.id === id);
  data[index] = { id, name, email };
  saveData();

  document.querySelector(".update_form").style.display = "none";
  document.querySelector(".addbtn").style.display = "block";
  readAll();
  showMessage("Record updated successfully!", "success");
}

// Delete record
function delet(id) {
  data = data.filter(f => f.id !== id);
  saveData();
  readAll();
  showMessage("Record deleted successfully!", "success");
}

// Search records
function searchData() {
  var query = document.querySelector(".search").value.toLowerCase();
  var filtered = data.filter(d => 
    d.name.toLowerCase().includes(query) || 
    d.email.toLowerCase().includes(query)
  );
  readAll(filtered);
}

// Reset all data
function resetData() {
  if (confirm("Are you sure? All data will be deleted!")) {
    data = [];
    localStorage.removeItem("crudData");
    readAll();
    showMessage("All data has been deleted!", "success");
  }
}

// Show message function
function showMessage(text, type = "success") {
  const msgBox = document.querySelector(".message");
  msgBox.textContent = text;
  msgBox.className = "message " + type; // apply success/error class
  msgBox.style.display = "block";

  setTimeout(() => {
    msgBox.style.display = "none";
  }, 3000);
}

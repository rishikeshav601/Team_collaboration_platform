const API_URL = "http://localhost:5000/api";

/* ================= AUTH ================= */

function protectPage() {
  if (!localStorage.getItem("token")) {
    location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("token");
  location.href = "login.html";
}

async function signup() {
  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: signupName.value,
        email: signupEmail.value,
        password: signupPassword.value
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    message.innerText = "Signup successful";
    setTimeout(() => location.href = "login.html", 1000);
  } catch (err) {
    message.innerText = err.message;
  }
}

async function login() {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: loginEmail.value,
        password: loginPassword.value
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    localStorage.setItem("token", data.token);
    location.href = "dashboard.html";
  } catch (err) {
    message.innerText = err.message;
  }
}

async function changePassword() {
  try {
    const res = await fetch(`${API_URL}/changepassword`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({
        oldPassword: oldPassword.value,
        newPassword: newPassword.value
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    message.innerText = "Password changed successfully";
  } catch (err) {
    message.innerText = err.message;
  }
}

/* ================= PROJECTS ================= */

async function loadProjects() {
  const res = await fetch(`${API_URL}/projects`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const projects = await res.json();
  projectList.innerHTML = "";

  projects.forEach(p => {
    const div = document.createElement("div");
    div.className = "project-card";
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.description || ""}</p>
      <button onclick="editProject('${p._id}')">Edit</button>
      <button class="delete" onclick="deleteProject('${p._id}')">Delete</button>
    `;
    projectList.appendChild(div);
  });
}

async function addProject() {
  await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify({
      name: projectName.value,
      description: projectDescription.value,
      members: projectMembers.value.split(",").map(m => m.trim())
    })
  });

  loadProjects();
}

async function editProject(id) {
  const name = prompt("New project name");
  if (!name) return;

  await fetch(`${API_URL}/projects/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify({ name })
  });

  loadProjects();
}

async function deleteProject(id) {
  if (!confirm("Delete project?")) return;

  await fetch(`${API_URL}/projects/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  loadProjects();
}

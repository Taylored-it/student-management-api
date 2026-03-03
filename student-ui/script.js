const API_URL = "http://localhost:8080/api/students";

// --- AUTH ---

function getAuthHeader() {
    return {
        "Authorization": "Basic " + localStorage.getItem("authToken"),
        "Content-Type": "application/json"
    };
}

function checkAuth() {
    if (!localStorage.getItem("authToken")) {
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("authToken");
    window.location.href = "login.html";
}

// --- INIT ---

document.addEventListener("DOMContentLoaded", () => {
    checkAuth();
    loadStudents();
});

// --- LOAD ALL STUDENTS ---

async function loadStudents() {
    try {
        const response = await fetch(`${API_URL}?page=0&size=100`, {
            headers: getAuthHeader()
        });

        if (response.status === 401) { logout(); return; }

        const data = await response.json();
        renderTable(data.content);
    } catch (error) {
        console.error("Failed to load students:", error);
    }
}

// --- SEARCH ---

let searchTimeout;

function handleSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(async () => {
        const query = document.getElementById("searchInput").value.trim();

        if (!query) {
            loadStudents();
            return;
        }

        try {
            const response = await fetch(`${API_URL}/search?name=${encodeURIComponent(query)}`, {
                headers: getAuthHeader()
            });

            if (response.status === 401) { logout(); return; }

            const data = await response.json();
            renderTable(data.content);
        } catch (error) {
            console.error("Search failed:", error);
        }
    }, 300);
}

// --- RENDER TABLE ---

function renderTable(students) {
    const tbody = document.getElementById("studentBody");
    tbody.innerHTML = "";

    if (!students || students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-msg">No students found.</td></tr>`;
        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");
        const escapedName   = student.name.replace(/'/g, "\\'");
        const escapedEmail  = student.email.replace(/'/g, "\\'");
        const escapedCourse = student.course.replace(/'/g, "\\'");
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="btn-edit" onclick="openEditModal(${student.id}, '${escapedName}', '${escapedEmail}', '${escapedCourse}')">Edit</button>
                <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// --- ADD STUDENT ---

document.getElementById("studentForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const student = {
        name:   document.getElementById("name").value,
        email:  document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    const message = document.getElementById("formMessage");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: getAuthHeader(),
            body: JSON.stringify(student)
        });

        if (response.status === 201) {
            message.style.color = "green";
            message.textContent = "Student added successfully!";
            document.getElementById("studentForm").reset();
            loadStudents();
        } else {
            const error = await response.json();
            message.style.color = "red";
            message.textContent = "Error: " + JSON.stringify(error.messages || error.message);
        }
    } catch (error) {
        message.style.color = "red";
        message.textContent = "Could not connect to the server.";
    }
});

// --- EDIT MODAL ---

function openEditModal(id, name, email, course) {
    document.getElementById("editId").value     = id;
    document.getElementById("editName").value   = name;
    document.getElementById("editEmail").value  = email;
    document.getElementById("editCourse").value = course;
    document.getElementById("editMessage").textContent = "";
    document.getElementById("editModal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("editModal").classList.add("hidden");
}

document.getElementById("editForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const student = {
        name:   document.getElementById("editName").value,
        email:  document.getElementById("editEmail").value,
        course: document.getElementById("editCourse").value
    };

    const message = document.getElementById("editMessage");

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: getAuthHeader(),
            body: JSON.stringify(student)
        });

        if (response.ok) {
            closeModal();
            loadStudents();
        } else {
            const error = await response.json();
            message.style.color = "red";
            message.textContent = "Error: " + JSON.stringify(error.messages || error.message);
        }
    } catch (error) {
        message.style.color = "red";
        message.textContent = "Could not connect to server.";
    }
});

// --- DELETE ---

async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: getAuthHeader()
        });
        loadStudents();
    } catch (error) {
        console.error("Failed to delete student:", error);
    }
}

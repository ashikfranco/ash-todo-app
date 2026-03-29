// Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const statsDiv = document.getElementById("stats");
const darkModeToggle = document.getElementById("darkModeToggle");

// Load data
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

// Init
applyDarkMode();
renderTasks();

// Events
addBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", renderTasks);
darkModeToggle.addEventListener("click", toggleDarkMode);

// Add task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return alert("Enter a task");

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  saveTasks();
  renderTasks();
  taskInput.value = "";
}

// Save
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render
function renderTasks() {
  const searchText = searchInput.value.toLowerCase();
  taskList.innerHTML = "";

  let filtered = tasks.filter(task =>
    task.text.toLowerCase().includes(searchText)
  );

  filtered.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span ondblclick="editTask(${task.id})">${task.text}</span>
      <div>
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

// Toggle
function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

// Delete
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// ✏ Edit Task
function editTask(id) {
  const newText = prompt("Edit task:");
  if (!newText) return;

  tasks = tasks.map(t =>
    t.id === id ? { ...t, text: newText } : t
  );

  saveTasks();
  renderTasks();
}

// 🌙 Dark Mode
function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem("darkMode", JSON.stringify(darkMode));
  applyDarkMode();
}

function applyDarkMode() {
  document.body.classList.toggle("dark", darkMode);
}

// 📊 Stats
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  statsDiv.innerHTML = `
    Total: ${total} | Completed: ${completed} | Pending: ${total - completed}
  `;
}
// ==============================
// To-Do List App (Module 2)
// By: Santiago Benjamín Irigoyen
// ==============================

// Task array stored in memory
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Cache DOM elements
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const stats = document.getElementById("stats");

// ===============
// Event Listeners
// ===============
addBtn.addEventListener("click", addTask);
renderTasks();

// ===============
// Functions
// ===============

// Add a task
function addTask() {
try {
const text = taskInput.value.trim();
if (!text) {
throw new Error("Task cannot be empty");
}

const task = {
id: Date.now(),
text,
priority: prioritySelect.value,
done: false,
createdAt: dayjs().format("YYYY-MM-DD HH:mm") // external lib Day.js
};

tasks.push(task);
saveTasks();
renderTasks();
taskInput.value = "";
} catch (err) {
alert("Error: " + err.message);
}
}

// Toggle task done/undone
function toggleTask(id) {
tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
saveTasks();
renderTasks();
}

// Delete a task
function deleteTask(id) {
tasks = tasks.filter(t => t.id !== id);
saveTasks();
renderTasks();
}

// Edit a task
function editTask(id) {
const newText = prompt("Edit your task:");
if (newText && newText.trim()) {
tasks = tasks.map(t => t.id === id ? { ...t, text: newText.trim() } : t);
saveTasks();
renderTasks();
}
}

// Filter tasks
function filterTasks(type) {
let filtered = tasks;
if (type === "done") filtered = tasks.filter(t => t.done);
if (type === "notDone") filtered = tasks.filter(t => !t.done);
renderTasks(filtered);
}

// Sort tasks by priority (high > medium > low)
function sortTasks() {
const order = { high: 1, medium: 2, low: 3 };
tasks.sort((a, b) => order[a.priority] - order[b.priority]);
saveTasks();
renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Recursive function to count completed tasks
function countCompleted(arr, index = 0) {
if (index >= arr.length) return 0;
return (arr[index].done ? 1 : 0) + countCompleted(arr, index + 1);
}

// Render tasks
function renderTasks(list = tasks) {
taskList.innerHTML = "";
list.forEach(task => {
const li = document.createElement("li");
li.className = task.done ? "done" : "";

li.innerHTML = `
<span>[${task.priority}] ${task.text} <small>(${task.createdAt})</small></span>
<div>
    <button onclick="toggleTask(${task.id})">✔</button>
    <button onclick="editTask(${task.id})">✏</button>
    <button onclick="deleteTask(${task.id})">🗑</button>
</div>
`;

taskList.appendChild(li);
});

const total = tasks.length;
const completed = countCompleted(tasks);
stats.textContent = `Total: ${total}, Completed: ${completed}`;
}
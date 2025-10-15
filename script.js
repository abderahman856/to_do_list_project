// Select elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const tasksContainer = document.getElementById("tasks");

// Load saved tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = createTaskElement(taskText);
  tasksContainer.appendChild(task);
  saveTasks();

  taskInput.value = "";
}

function createTaskElement(text) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");

  const taskText = document.createElement("span");
  taskText.textContent = text;

  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔️";
  completeBtn.addEventListener("click", () => {
    taskDiv.classList.toggle("completed");
    saveTasks();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑️";
  deleteBtn.addEventListener("click", () => {
    taskDiv.remove();
    saveTasks();
  });

  taskDiv.appendChild(taskText);
  taskDiv.appendChild(completeBtn);
  taskDiv.appendChild(deleteBtn);

  return taskDiv;
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll(".task").forEach((task) => {
    tasks.push({
      text: task.querySelector("span").textContent,
      completed: task.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach((t) => {
    const task = createTaskElement(t.text);
    if (t.completed) task.classList.add("completed");
    tasksContainer.appendChild(task);
  });
}

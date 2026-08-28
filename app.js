const STORAGE_KEY = "tasks";

const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const descriptionInput = document.getElementById("task-description");
const openList = document.getElementById("open-list");
const doneList = document.getElementById("done-list");
const openCount = document.getElementById("open-count");
const doneCount = document.getElementById("done-count");
const openEmpty = document.getElementById("open-empty");
const doneEmpty = document.getElementById("done-empty");

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();

function render() {
  openList.innerHTML = "";
  doneList.innerHTML = "";

  const open = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  openCount.textContent = `(${open.length})`;
  doneCount.textContent = `(${done.length})`;
  openEmpty.style.display = open.length ? "none" : "block";
  doneEmpty.style.display = done.length ? "none" : "block";

  open.forEach((task) => openList.appendChild(renderTask(task)));
  done.forEach((task) => doneList.appendChild(renderTask(task)));
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item" + (task.done ? " done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", () => toggleDone(task.id));

  const content = document.createElement("div");
  content.className = "task-content";

  const title = document.createElement("div");
  title.className = "task-title";
  title.textContent = task.title;
  content.appendChild(title);

  if (task.description) {
    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description;
    content.appendChild(description);
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Aufgabe löschen";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  li.appendChild(checkbox);
  li.appendChild(content);
  li.appendChild(deleteBtn);
  return li;
}

function addTask(title, description) {
  tasks.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    title,
    description,
    done: false,
  });
  saveTasks(tasks);
  render();
}

function toggleDone(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks(tasks);
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks(tasks);
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  if (!title) return;
  addTask(title, description);
  form.reset();
  titleInput.focus();
});

render();

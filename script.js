let todoList = JSON.parse(localStorage.getItem("todoList")) || [];

// Load dark mode
const darkToggle = document.getElementById("darkToggle");
if (localStorage.getItem("darkMode") === "on") {
  document.body.classList.add("dark");
  darkToggle.checked = true;
}

darkToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", darkToggle.checked ? "on" : "off");
});

renderTodoList();

function showNotification(msg) {
  const box = document.getElementById("notification");
  box.innerText = msg;
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

function renderTodoList() {
  let html = "";

  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];

    html += `
      <div class="todo-item">
        <div>
          <strong>${todo.name}</strong>
          <br>
          <small>${todo.dueDate}</small>
          <br>
          <span class="category">Category: ${todo.category}</span>
        </div>

        <div class="btn-group">
          <button class="edit-btn" onclick="editTodo(${i})">Edit</button>
          <button class="delete-btn" onclick="deleteTodo(${i})">Delete</button>
        </div>
      </div>
    `;
  }

  document.querySelector(".js-todo-list").innerHTML = html;
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

function addTodo() {
  const name = document.querySelector(".js-name-input").value;
  const dueDate = document.querySelector(".js-due-date-input").value;
  const category = document.querySelector(".js-category").value;

  if (name === "") {
    showNotification("Please enter a task name");
    return;
  }

  // Check if due date passed
  if (dueDate && new Date(dueDate) < new Date()) {
    document.getElementById("sound-alert").play();
    showNotification("⚠ This task is already due or overdue!");
  }

  todoList.push({ name, dueDate, category });

  document.getElementById("sound-add").play();

  document.querySelector(".js-name-input").value = "";
  document.querySelector(".js-due-date-input").value = "";

  renderTodoList();
}

function deleteTodo(i) {
  todoList.splice(i, 1);

  document.getElementById("sound-delete").play();

  renderTodoList();
}

function editTodo(i) {
  const newName = prompt("Edit task name:", todoList[i].name);
  const newDate = prompt("Edit due date (YYYY-MM-DD):", todoList[i].dueDate);

  if (newName) todoList[i].name = newName;
  if (newDate) todoList[i].dueDate = newDate;

  document.getElementById("sound-edit").play();

  renderTodoList();
}

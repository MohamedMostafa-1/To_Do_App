let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let error = "";

// choose ui elements
const inputTask = document.getElementById("taskInput");
const inputCategory = document.getElementById("taskCategory");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");
const uiError = document.getElementById("error");


function addTask() {
  let taskInput = inputTask.value.trim();
  let categoryTask = inputCategory.value.trim();
  let time = taskTime.value.trim();
  

  if (!taskInput || !categoryTask || !time) {
    error = "Please fill in all the fields";
    uiError.textContent = error;
    return;
  }
  

  const task = {
    task: taskInput,
    categoryTask: categoryTask,
    time: time,
    id: Date.now(),
    completed: false,
  };

  tasks.push(task);
  saveTasks();

  inputTask.value = "";
  inputCategory.value = "";
  taskTime.value = "";
  uiError.textContent = "";
  renderTasks();
}

const renderTasks = () => {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <span class="task-category category-${task.categoryTask}">${task.categoryTask}</span>
      <div>
        <span class="task-text">${task.task}</span>
        <div class="task-time">${task.time}</div>
      </div>
      <div class="task-actions">
        <button onclick="toggleComplete(${task.id})">✔️</button>
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });
};

function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
      // ✅ هنا نعمل sort
    tasks.sort((a,b)=>{
      if(a.completed === b.completed) return 0;
      return a.completed ? 1 : -1
    })
    saveTasks();
    renderTasks();
  }
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    const newText = prompt("edit text", task.task);
    const newcat = prompt("edit category", task.categoryTask);
    const newtime = prompt("edit time", task.time);
    if (newText && newtime && newcat !==null ) {
      task.task = newText.trim();
      task.categoryTask = newcat.trim();
      task.time = newtime.trim();
      saveTasks();
      renderTasks();
    }
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskBtn.addEventListener("click", addTask);

// ⬅️ عشان أول ما تفتح الصفحة يعرض المهام المخزنة
renderTasks();

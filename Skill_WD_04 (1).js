
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const header = document.createElement("div");
        header.className = "task-header";

        const title = document.createElement("span");
        title.textContent = task.text;
        if (task.completed) title.classList.add("completed");

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✓";
        completeBtn.className = "complete";
        completeBtn.onclick = () => toggleComplete(index);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteTask(index);

        buttons.appendChild(completeBtn);
        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        header.appendChild(title);
        header.appendChild(buttons);

        li.appendChild(header);

        if (task.date) {
            const date = document.createElement("small");
            date.textContent = "Due: " + new Date(task.date).toLocaleString();
            li.appendChild(date);
        }

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    const date = taskDate.value;

    if (text === "") return;

    tasks.push({
        text: text,
        date: date,
        completed: false
    });

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

addBtn.addEventListener("click", addTask);

renderTasks();

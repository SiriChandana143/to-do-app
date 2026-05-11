const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Ask notification permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

// Load tasks
window.onload = () => {
    tasks.forEach(task => {
        renderTask(task);
        scheduleReminder(task);
    });
};

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();
    const date = taskDate.value;
    const time = taskTime.value;

    if (!text || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        date,
        time,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTask(task);
    scheduleReminder(task);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function renderTask(task) {

    const li = document.createElement("li");

    if (task.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
    
    <div class="task-left">

        <button class="complete-btn">✓</button>

        <div class="task-info">
            <h3>${task.text}</h3>

            <div class="task-details">
                <span>📅 ${task.date}</span>
                <span>⏰ ${task.time}</span>
            </div>
        </div>

    </div>

    <button class="delete-btn">Delete</button>

    `;

    // Complete Task
    li.querySelector(".complete-btn").addEventListener("click", () => {

        task.completed = !task.completed;

        li.classList.toggle("completed");

        saveTasks();
    });

    // Delete Task
    li.querySelector(".delete-btn").addEventListener("click", () => {

        tasks = tasks.filter(t => t.id !== task.id);

        li.remove();

        saveTasks();
    });

    taskList.appendChild(li);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Reminder Function
function scheduleReminder(task) {
    const taskDateTime = new Date(`${task.date}T${task.time}`);

    const now = new Date();

    const delay = taskDateTime - now;

    if (delay > 0) {
        setTimeout(() => {
            showNotification(task.text);
        }, delay);
    }
}

// Show Browser Notification
function showNotification(taskText) {
    if (Notification.permission === "granted") {
        new Notification("Task Reminder 🔔", {
            body: taskText
        });
    }
}
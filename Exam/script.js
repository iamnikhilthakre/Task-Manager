let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;
    const taskId = document.getElementById("taskId").value;

    if (!title || !dueDate) {
        alert("Task title and due date are required!");
        return;
    }

    if (taskId) {
        const task = tasks.find(t => t.id == taskId);
        task.title = title;
        task.description = description;
        task.dueDate = dueDate;
        task.priority = priority;
    } else {
        tasks.push({
            id: Date.now(),
            title,
            description,
            dueDate,
            priority
        });
    }

    saveTasks();
    clearInputs();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    const filter = document.getElementById("filterPriority").value;
    const search = document.getElementById("search").value.toLowerCase();

    taskList.innerHTML = "";


    tasks.filter(task => filter === "All" || task.priority === filter)
    tasks.filter(task => task.title.toLowerCase().includes(search))
    tasks.forEach(task => {
        taskList.innerHTML += `
                    <div class="card mb-2">
                        <div class="card-body">
                            <h5 class="card-title">${task.title}</h5>
                            <p class="card-text">${task.description}</p>
                            <p class="mb-1"><strong>Due:</strong> ${task.dueDate}</p>
                            <p><strong>Priority:</strong> ${task.priority}</p>
                            <button class="btn btn-primary btn-sm me-2"
                                    onclick="editTask(${task.id})">Edit</button>
                            <button class="btn btn-danger btn-sm"
                                    onclick="deleteTask(${task.id})">Delete</button>
                        </div>
                    </div>
                `;
    });
}

function editTask(id) {
    let task;

    for (let t of tasks) {
        if (t.id === id) {
            task = t;
            break;
        }
    }


    document.getElementById("taskId").value = task.id;
    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;
}

function deleteTask(id) {
    tasks.forEach((task, index) => {
        if (task.id === id) {
            tasks.splice(index, 1);
        }
    });
    saveTasks();
    displayTasks();
}

function clearInputs() {
    document.getElementById("taskId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priority").value = "";
}

displayTasks();
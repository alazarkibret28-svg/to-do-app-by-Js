function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskList = document.getElementById("taskList");

    let task = taskInput.value;
    let date = taskDate.value;

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <strong>${task}</strong><br>
        Date: ${date}
        <br><br>
        <button onclick="completeTask(this)">Done</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}

function completeTask(button) {
    button.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
    button.parentElement.remove();
}
const API_URL = "http://localhost:5000/tasks";

// Load tasks when page opens
window.onload = async function () {
    const res = await fetch(API_URL);
    const data = await res.json();

    data.forEach(task => {
        displayTask(task);
    });
};

// Add new task
async function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task })
    });

    displayTask(task);
    input.value = "";
}

// Display task in UI
function displayTask(task) {
    let li = document.createElement("li");
    li.textContent = task;
    document.getElementById("taskList").appendChild(li);
}
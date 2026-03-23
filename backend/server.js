const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let tasks = [];

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Add new task
app.post("/tasks", (req, res) => {
    const task = req.body.task;
    tasks.push(task);
    res.json({ message: "Task added" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
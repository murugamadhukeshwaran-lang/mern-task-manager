const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors({ origin: ["http://localhost:3000", "http://127.0.0.1:3000"] }));
app.use(express.json());

/* MongoDB Connection */

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskmanager_portfolio")
.then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, "127.0.0.1", () => console.log("Server running on port 5000"));
})
.catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
});

/* Task Schema */

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
    priority: String,
    dueDate: String,
    status: {
        type: String,
        default: "Pending"
    }
});

const Task = mongoose.model("Task", TaskSchema);

/* Routes */

app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post("/tasks", async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.json(task);
});

app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

/* Portfolio repair: frontend Done button requires a status update route. */
app.put("/tasks/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }
    if (!["Pending", "Completed"].includes(req.body?.status)) {
        return res.status(400).json({ message: "Invalid task status" });
    }
    const task = await Task.findByIdAndUpdate(
        req.params.id, { status: req.body.status }, { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
});

import Task from "../models/Task.js";

export async function getAllTasks(req, res) {
  try {
    const tasks = await Task.find({
      assignedUsers: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error in getAllTasks:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function createTask(req, res) {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const newTask = new Task({
      title,
      description,
      completed: false,
      assignedUsers: [req.user._id],
    });

    const savedTask = await newTask.save();

    res.status(201).json(savedTask);
  } catch (error) {
    console.error("Error in createTask:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}
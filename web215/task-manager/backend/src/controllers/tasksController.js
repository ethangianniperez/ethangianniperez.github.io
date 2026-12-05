import Task from "../models/Task.js";
import mongoose from "mongoose";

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

export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Completion status must be true or false",
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: id,
        assignedUsers: req.user._id,
      },
      {
        title: title.trim(),
        description: description.trim(),
        completed,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found or access denied",
      });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Error in updateTask:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function deleteTask(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      assignedUsers: req.user._id,
    });

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found or access denied",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleteTask:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
}
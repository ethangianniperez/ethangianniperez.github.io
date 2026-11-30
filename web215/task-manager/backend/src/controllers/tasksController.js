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

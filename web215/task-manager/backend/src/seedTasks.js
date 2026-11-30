import mongoose from "mongoose";
import dotenv from "dotenv";
import Task from "./models/Task.js";
import User from "./models/User.js";

dotenv.config();

const seedTasks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);


    const user = await User.findOne({ username: "web215user" });

    if (!user) {
      throw new Error("No user found. Create an account first.");
    }

    const tasks = [
      { title: "Complete homework", description: "Finish weekly assignments.", completed: false },
      { title: "Check emails", description: "Review unread emails.", completed: true },
      { title: "Clean workspace", description: "Organize desk and computer.", completed: false },
      { title: "Study JavaScript", description: "Practice JavaScript fundamentals.", completed: false },
      { title: "Buy groceries", description: "Purchase groceries for the week.", completed: true },
      { title: "Update portfolio", description: "Add recent programming projects.", completed: false },
      { title: "Review schedule", description: "Plan upcoming appointments.", completed: true },
      { title: "Practice coding", description: "Complete programming exercises.", completed: false },
      { title: "Wash the car", description: "Clean the interior and exterior.", completed: false },
      { title: "Organize files", description: "Sort computer files and documents.", completed: true },
      { title: "Work on project", description: "Continue developing the Task Manager.", completed: false },
      { title: "Read a book", description: "Read the next chapter.", completed: false },
    ];

    const assignedTasks = tasks.map((task) => ({
      ...task,
      assignedUsers: [user._id],
    }));

    await Task.insertMany(assignedTasks);

    console.log("12 sample tasks added successfully!");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedTasks();
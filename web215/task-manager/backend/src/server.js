import "dotenv/config";
import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import tasksRoutes from "./routes/tasksRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import protect from "./middleware/authMiddleware.js";

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());
app.use(rateLimiter);

// Authentication routes
app.use("/api/auth", authRoutes);

// Task routes
app.use("/api/tasks", tasksRoutes);

// Protected dashboard route
app.get("/api/dashboard", protect, (req, res) => {
  res.json({
    message: "You're logged in!",
    username: req.user.username,
  });
});

// Health check
app.get("/", (req, res) => {
  res.send("Task Manager Backend API is running!");
});

// Connect to MongoDB and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});
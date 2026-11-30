import express from "express";
import { getAllTasks, createTask } from "../controllers/tasksController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAllTasks);
router.post("/", protect, createTask);

export default router;
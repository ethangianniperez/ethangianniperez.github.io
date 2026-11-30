import express from "express";
import { getAllTasks } from "../controllers/tasksController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAllTasks);

export default router;
import express from "express";
import auth from "../middleware/authMiddleware.js";

import admin from "../middleware/adminMiddleware.js";
import Task from "../models/Task.js";

const router = express.Router();


// ✅ ADMIN creates task
router.post("/", auth, admin, async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.json(task);
  } catch (error) {
    res.status(500).json(error.message);
  }
});


// ✅ ALL logged users can view tasks
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo");
    res.json(tasks);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

export default router;

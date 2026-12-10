
const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");

// GET semua task
router.get("/", taskController.getAllTasks);

// GET task berdasarkan ID
router.get("/:id", taskController.getTaskById);

// CREATE task
router.post("/", taskController.createTask);

// UPDATE task
router.put("/:id", taskController.updateTask);

// DELETE task
router.delete("/:id", taskController.deleteTask);

module.exports = router;


const express = require("express")
const router = express.Router()

const protect = require("../Middleware/authMiddleware")

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../Controller/taskController")

router.get("/", protect, getTasks)

router.post("/", protect, createTask)

router.put("/:id", protect, updateTask)

router.delete("/:id", protect, deleteTask)

module.exports = router
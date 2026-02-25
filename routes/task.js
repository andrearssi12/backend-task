const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Task = require("../models/task");

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const tasks = await Task.findAll({
    where: { owner_id: req.user.id },
  });

  res.json(tasks);
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;

    const task = await Task.create({
      title,
      owner_id: req.user.id,
      status: "pending",
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id/start", async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, owner_id: req.user.id },
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = "in_progress";
    task.start_time = new Date();
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id/end", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, owner_id: req.user.id },
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = "completed";
    task.end_time = new Date();

    task.proof = req.body.proof || null;

    if (task.start_time) {
      task.duration_minutes = Math.round((task.end_time - task.start_time) / 60000);
    }

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

const db = require("../data/database");

const getTasks = (req, res) => {
  res.status(200).json({
    success: true,
    data: db.tasks
  });
};

const createTask = (req, res) => {
  const { title, projectId, status } = req.body;

  if (!title || !projectId) {
    return res.status(400).json({
      success: false,
      message: "Title and Project ID required"
    });
  }

  const project = db.projects.find(
    p => p.id == projectId
  );

  if (!project) {
    return res.status(404).json({
      success: false,
      message: "Project not found"
    });
  }

  const task = {
    id: Date.now(),
    title,
    projectId,
    status: status || "Pending",
    createdAt: new Date()
  };

  db.tasks.push(task);

  res.status(201).json({
    success: true,
    data: task
  });
};

const updateTask = (req, res) => {
  const task = db.tasks.find(
    t => t.id == req.params.id
  );

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  task.status = req.body.status;

  res.status(200).json({
    success: true,
    data: task
  });
};

const deleteTask = (req, res) => {
  const index = db.tasks.findIndex(
    t => t.id == req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  db.tasks.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Task deleted"
  });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
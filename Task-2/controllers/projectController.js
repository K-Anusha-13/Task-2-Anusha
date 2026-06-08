const db = require("../data/database");

const getProjects = (req, res) => {
  res.status(200).json({
    success: true,
    data: db.projects
  });
};

const createProject = (req, res) => {
  const { name, owner } = req.body;

  if (!name || !owner) {
    return res.status(400).json({
      success: false,
      message: "Project name and owner are required"
    });
  }

  const project = {
    id: Date.now(),
    name,
    owner,
    createdAt: new Date()
  };

  db.projects.push(project);

  res.status(201).json({
    success: true,
    data: project
  });
};

module.exports = {
  getProjects,
  createProject
};
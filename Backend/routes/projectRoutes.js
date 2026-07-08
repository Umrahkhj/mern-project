const routes = require('express').Router()

const {
  addProject,
  approveProject,
  rejectProject,
  teacherProjects,
  studentProjects,
  deleteProject
} = require('../controllers/projectController')

const { verifyToken } = require('../middleware/authMiddle')

routes.post("/addproject", verifyToken, addProject)

routes.patch("/project/:id/approve", verifyToken, approveProject)

routes.patch("/project/:id/reject", verifyToken, rejectProject)

routes.get("/student/projects", verifyToken, studentProjects)

routes.get("/teacher/projects", verifyToken, teacherProjects)

routes.delete("/delete/project/:id", verifyToken, deleteProject)

module.exports = routes
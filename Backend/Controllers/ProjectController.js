const Project = require('../models/projectSchema')

// 1. ADD PROJECT
const addProject = async (req, res) => {
    try {
        const project = await Project.create(req.body)
        res.status(201).json({ message: "Project Added Successfully", project })
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to add project" })
    }
}

// 2. APPROVE PROJECT
const approveProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }
        project.status = "approved"
        await project.save()
        res.status(200).json({ message: "Project Approved Successfully", project })
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to approve project" })
    }
}

// 3. REJECT PROJECT (Typo Fixed)
const rejectProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }
        project.status = "rejected"
        await project.save()
        res.status(200).json({ message: "Project Rejected Successfully", project }) // Fix: Project Project -> Project Rejected
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to reject project" })
    }
}

// 4. STUDENT PROJECTS
const studentProjects = async (req, res) => {
    try {
        // Headers hamesha small letters mein check hote hain express mein
        const studentId = req.headers.studentid || req.headers.studentId
        
        if (!studentId) {
            return res.status(400).json({ message: "Student ID is required in headers" })
        }

        const projects = await Project.find({ studentId }).populate("teacherId", "name email")
        res.status(200).json(projects)
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to fetch student projects" })
    }
}

// 5. TEACHER PROJECTS
const teacherProjects = async (req, res) => {
    try {
        const teacherId = req.headers.teacherid || req.headers.teacherId
        
        if (!teacherId) {
            return res.status(401).json({ message: "Teacher ID is required in headers" })
        }
        
        const projects = await Project.find({ teacherId }).populate("studentId", "name email")
        res.status(200).json(projects)
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to fetch teacher projects" })
    }
}

// 6. DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const deletedProject = await Project.findByIdAndDelete(req.params.id)
        if (!deletedProject) {
            return res.status(404).json({ message: "Project not found" })
        }
        res.status(200).json({ message: "Project deleted Successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message || "Failed to delete project" })
    }
}

module.exports = { 
    addProject, 
    approveProject, 
    rejectProject, 
    studentProjects, 
    deleteProject, 
    teacherProjects 
}
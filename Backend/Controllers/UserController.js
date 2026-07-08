const Users = require('../models/userSchema');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const SECRET = "mern_auth_secret_2026";

// 1. REGISTER CONTROLLER (Corrected)
const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Validation check taaki khali data database tak na jaye
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, Email, and Password are required fields."
            });
        }

        // SEEDHA DATA PASS KAREIN: userSchema ka middleware khud hi password ko single time hash karega
        const addUser = await Users.create({
            name,
            email,
            password, 
            role: role || "Student" // default student agar kuch na bheja ho
        });

        res.status(201).json({
            message: "User added successfully. You can login now.",
            addUser
        });

    } catch (error) {
        console.error("--- Mongoose Registration Error ---");
        console.error(error);
        console.error("-----------------------------------");

        res.status(400).json({
            message: error.message || "Registration failed"
        });
    }
};

// 2. LOGIN CONTROLLER
const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Both Email and Password are required"
        });
    }

    try {
        const userData = await Users.findOne({ email });

        if (!userData) {
            return res.status(400).json({
                message: "Email not found. Please register."
            });
        }

        const isMatch = await bcrypt.compare(password, userData.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Password mismatch"
            });
        }

        const token = jwt.sign(
            { id: userData._id, email: userData.email },
            SECRET,
            { expiresIn: "24h" } // Isko 1m se badha kar 24h kar diya taaki token turant expire na ho
        );

        if (userData.role === "Teacher") {
            return res.status(200).json({
                message: "Welcome Teacher",
                userData,
                token
            });
        }

        res.status(200).json({
            message: "Login Successful",
            userData,
            token
        });

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error });
    }
};

// 3. DASHBOARD CONTROLLER
const dashboard = async (req, res) => {
    try {
        const userProfile = await Users.findById(req.params.id);
        if (!userProfile) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({
            message: `${userProfile.name} - ${userProfile.role}`
        });
    } catch (error) {
        res.status(400).json({ message: "Error fetching dashboard", error });
    }
};

// 4. TEACHERS CONTROLLER
const teachers = async (req, res) => {
    try {
        const allTeachers = await Users.find({ role: "Teacher" });
        res.status(200).json(allTeachers);
    } catch (error) {
        res.status(400).json({ message: "Error fetching teachers", error });
    }
};

// 5. UPLOAD FILES CONTROLLER
const uploadFiles = async (req, res) => {
    try {
        res.status(200).json({
            message: "File uploaded successfully",
            file: req.file
        });
    } catch (error) {
        res.status(500).json({
            message: "Upload failed",
            error
        });
    }
};

module.exports = {
    login,
    register,
    dashboard,
    teachers,
    uploadFiles
};
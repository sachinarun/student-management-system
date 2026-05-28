const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const Student = require("./models/Student");
const Admin = require("./models/Admin");

const app = express();

app.use(cors());
app.use(express.json());

// MONGODB CONNECTION

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// ==========================
// REGISTER API
// ==========================

app.post("/register", async (req, res) => {

    try {

        const { email, password } = req.body;

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {

            return res.status(400).json({
                message: "Admin already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = new Admin({
            email,
            password: hashedPassword
        });

        await newAdmin.save();

        res.status(201).json({
            message: "Admin Registered Successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// LOGIN API
// ==========================

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {

            return res.status(400).json({
                message: "Admin not found"
            });

        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {

            return res.status(400).json({
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// HOME ROUTE
// ==========================

app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

// ==========================
// GET ALL STUDENTS
// ==========================

app.get("/allstudents", async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// ADD STUDENT
// ==========================

app.post("/students", async (req, res) => {

    try {

        const newStudent = new Student(req.body);

        await newStudent.save();

        res.status(201).json({
            message: "Student Added Successfully",
            student: newStudent
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// DELETE STUDENT
// ==========================

app.delete("/students/:id", async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Student Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// UPDATE STUDENT
// ==========================

app.put("/students/:id", async (req, res) => {

    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Student Updated Successfully",
            student: updatedStudent
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// ==========================
// SERVER
// ==========================

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
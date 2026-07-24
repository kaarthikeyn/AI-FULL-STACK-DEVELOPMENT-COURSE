import express from "express";
import Student from "./Studentschema.js";
import requiredAuth from "./authMiddleware.js";  //verifies a JWT
import signupRouter from "./Teacher/signup.js";
import loginRouter from "./Teacher/login.js";
import cors from "cors";     //communicate front and back host

const app = express();
app.use(cors());       //enables CORS for all routes - frontend can send requests to this backend
app.use(express.json());        // creates the Express application
app.use("/teachers", signupRouter);     //connect your teacher routers to the application
app.use("/teachers", loginRouter);

app.get("/students", requiredAuth, async (req, res) => {        // Get All Students Belonging To The Logged-In Teacher
    try {
        const students = await Student.find({ teacherId: req.teacher.teacherId });
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/students/:id", requiredAuth, async (req, res) => {        // Get Student By ID (only if it belongs to the logged-in teacher)
    try {
        const student = await Student.findOne({
            _id: req.params.id,
            teacherId: req.teacher.teacherId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found..."
            });
        }

        res.status(200).json(student);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.post("/students", requiredAuth, async (req, res) => {       // Create Student (entered by the logged-in teacher)
    try {
        const { name, age, email, course } = req.body;
        const student = new Student({
            name,
            age,
            email,
            course,
            teacherId: req.teacher.teacherId
        });
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});

app.put("/students/:id", requiredAuth, async (req, res) => {        // Update Student (only if it belongs to the logged-in teacher)
    try {
        const { name, age, email, course } = req.body;

        const updatedStudent = await Student.findOneAndUpdate(
            { _id: req.params.id, teacherId: req.teacher.teacherId },
            { name, age, email, course },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                error: "Student Not Found..."
            });
        }

        res.status(200).json(updatedStudent);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});

app.delete("/students/:id", requiredAuth, async (req, res) => {     // Delete Student (only if it belongs to the logged-in teacher)
    try {

        const deletedStudent = await Student.findOneAndDelete({
            _id: req.params.id,
            teacherId: req.teacher.teacherId
        });

        if (!deletedStudent) {
            return res.status(404).json({
                error: "Student Not Found..."
            });
        }

        res.status(204).send();

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

export default app;

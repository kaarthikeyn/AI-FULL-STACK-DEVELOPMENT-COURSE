import express from "express";
import bcrypt from "bcryptjs";
import Teacher from "./teacher.js";
const router = express.Router();
router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingTeacher = await Teacher.findOne({
            email
        });

        if (existingTeacher) {
            return res.status(400).json({
                error: "Teacher already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );
        const teacher = await Teacher.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Teacher signup successful",
            teacher: {
                id: teacher._id,
                name: teacher.name,
                email: teacher.email
            }
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
export default router;
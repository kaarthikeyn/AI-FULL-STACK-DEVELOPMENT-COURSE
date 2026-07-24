import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Teacher from "./teacher.js";
const router = express.Router();
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const teacher = await Teacher.findOne({
            email
        });
        if (!teacher) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            teacher.password
        );
        if (!isMatch) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }
        const token = jwt.sign(
            {
                teacherId: teacher._id,
                email: teacher.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );
        res.status(200).json({
            message: "Login successful",
            token
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
export default router;
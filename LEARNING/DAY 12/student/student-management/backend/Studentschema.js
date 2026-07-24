import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        age: {
            type: Number,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        course: {
            type: String,
            required: true,
            trim: true
        },
        teacherId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"Teacher",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Student = mongoose.model("students", studentSchema);

export default Student;

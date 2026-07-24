import mongoose from "mongoose";
import "dotenv/config";
import app from "./app.js";

mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })   //connects my application to MongoDB
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Connection Error:", err.message));

mongoose.connection.on("error", (err) => console.log("MongoDB Runtime Error:", err.message));
mongoose.connection.on("disconnected", () => console.log("MongoDB Disconnected"));              //runs when the MongoDB connection gets disconnected

app.listen(3002, () => {
    console.log(`Server Running on Port: http://localhost:3002`);
});

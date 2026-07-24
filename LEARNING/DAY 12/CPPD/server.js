import express from "express";
import mongoose from "mongoose";
import Recipe from "./Recipe.js";
// import env from "dotenv"
import "dotenv/config";
const app = express();

app.use(express.json());

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// Get All Recipes

app.get("/recipe", async (req, res) => {
    try {
        console.log("in /recipe");
        console.log(Recipe);
        const recipes = await Recipe.find();
        res.status(200).json(recipes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Get Recipe By ID
app.get("/recipe/:id", async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe Not Found..."
            });
        }

        res.status(200).json(recipe);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// Create Recipe
app.post("/recipe", async (req, res) => {
    try {
        const recipe = new Recipe(req.body);
        const savedRecipe = await recipe.save();

        res.status(201).json(savedRecipe);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// Update Recipe
app.put("/recipe/:id", async (req, res) => {
    try {

        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedRecipe) {
            return res.status(404).json({
                error: "Recipe Not Found..."
            });
        }

        res.status(200).json(updatedRecipe);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// Delete Recipe
app.delete("/recipe/:id", async (req, res) => {
    try {

        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);

        if (!deletedRecipe) {
            return res.status(404).json({
                error: "Recipe Not Found..."
            });
        }

        res.status(204).send();

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

app.listen(3001, () => {
    console.log("Server Running on Port: http://localhost:3001");
});
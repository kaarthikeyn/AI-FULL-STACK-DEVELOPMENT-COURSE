import recipes from "./recipedetails.js";
import express from "express";
const app = express();
app.use(express.json());
app.get("/recipe",(req,res) => {
    res.send(recipes);

});
app.get("/recipe/:id", (req,res) => {
    const recipeID= parseInt(req.params.id);
    const recipeFound = recipes.find((r) => r.id === recipeID);
    if(!recipeFound){
        return res.status(404).json({ 
            message: "Recipe Not Found..."
        });
    }
    res.status(200).json(recipeFound);
});
app.post("/recipe",(req,res) => {
    console.log("POST route called");
    console.log(req.body);
    const newRecipe={id: Date.now(),...req.body};
    recipes.push(newRecipe);
    res.status(201).json(newRecipe);
});
app.put("/recipe/:id",(req,res) => {
    const recipe=recipes.find((r) => r.id===Number(req.params.id));
    if(!recipe) return res.status(404).json({error:"Recipe Not Found..."});
    Object.assign(recipe,req.body);
    res.json(recipe);
});
app.delete("/recipe/:id",(req,res) => {
    const index=recipes.findIndex((r) => r.id === Number(req.params.id));
    if(index===-1){
        return res.status(404).json({
            error:"Recipe Not Found..."
        });
    }
    recipes.splice(index,1);
    res.status(204).send();
});
app.listen(3001, () => console.log("Running"));


import { useState } from "react";
import SearchBar from "./SearchBar";
import RecipeList from "./RecipeList";
import RecipeDetail from "./RecipeDetails";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import { searchRecipes, getRecipeDetails } from "./api";
import "./App.css";
function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function handleSearch(ingredient) {       //It runs whenever the user clicks Search
    setLoading(true);                             //Loading recipes...
    setError("");
    setSelectedRecipe(null);
    try {     //fetch data.
      const data = await searchRecipes(ingredient);               //Calls the API
      setRecipes(data);                                           //Stores recipes inside state
    } catch (err) {                                               //Runs only if an error occurs
      setError("Failed to fetch recipes.");
      setRecipes([]);                                             //Clears previous recipes
    }   
    setLoading(false);
  }
  async function handleRecipeClick(id) {                          //Runs when the user clicks a recipe
    setLoading(true);
    try {
      const recipe = await getRecipeDetails(id);                  //Fetches complete details of one recipe
      setSelectedRecipe(recipe);                                  //Stores the selected recipe  //Now the detail page is shown.
    } catch (err) {
      setError("Failed to load recipe details.");
    }
    setLoading(false);
  }
  return (
    <div className="app">
      <h1>🍽 சமையல் குறிப்புகள் </h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !selectedRecipe && (
        <RecipeList recipes={recipes} onSelect={handleRecipeClick} />
      )}
      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} />}
    </div>
  );
}
export default App;
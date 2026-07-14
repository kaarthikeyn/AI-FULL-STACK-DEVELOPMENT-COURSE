function RecipeCard({ recipe, onSelect }) {
  return (
    <div
      className="recipe-card"
      onClick={() => onSelect(recipe.idMeal)}
    >
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h3>{recipe.strMeal}</h3>
    </div>
  );
}

export default RecipeCard;
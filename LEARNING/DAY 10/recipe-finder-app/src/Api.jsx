const BASE_URL = "https://www.themealdb.com/api/json/v1/1";
export async function searchRecipes(ingredient) {
  const response = await fetch(
    `${BASE_URL}/filter.php?i=${ingredient}`
  );
  if (!response.ok) {
    throw new Error("Error");
  }
  const data = await response.json();
  return data.meals || [];
}
export async function getRecipeDetails(id) {
  const response = await fetch(
    `${BASE_URL}/lookup.php?i=${id}`
  );
  if (!response.ok) {
    throw new Error("Error");
  }
  const data = await response.json();
  return data.meals[0];
}
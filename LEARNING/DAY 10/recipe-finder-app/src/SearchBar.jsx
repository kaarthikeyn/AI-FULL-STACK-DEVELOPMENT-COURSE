import { useState } from "react";
function SearchBar({ onSearch }) {
  const [ingredient, setIngredient] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!ingredient.trim()) return;
    onSearch(ingredient);
  }
  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Enter ingredient..."
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
      />
      <button type="submit">
        தேடல்
      </button>
    </form>
  );
}
export default SearchBar;
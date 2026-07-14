# Day 10 - 13th July 2026

# prompt

"I'm building a recipe finder app using API. Help me draft a one-page plan: core features, a
list of components with their props, and how data flows between them."

# Ai Generated

Recipe Finder – One Page Plan
Project Goal

Build a web application where users can search for an ingredient, view matching recipes, and click a recipe to see full details.

Features
1. Search
Search recipes by ingredient
Input field and Search button
Validate empty input
2. Results List
Display matching recipes
Show:
Recipe image
Recipe name
If no recipes are found, show a message
3. Recipe Details

When a recipe is clicked, display:

Recipe image
Recipe name
Category
Area (Cuisine)
Ingredients
Instructions
API

Use TheMealDB API

Search by ingredient:

https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken

Recipe details:

https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772
Components
App
│
├── SearchBar
├── Loading
├── ErrorMessage
├── RecipeList
│      └── RecipeCard
└── RecipeDetail
State
ingredient
recipes
selectedRecipe
loading
error
User Flow
Enter ingredient
        ↓
Click Search
        ↓
Loading...
        ↓
Recipes displayed
        ↓
Click recipe
        ↓
Recipe details shown
Loading State

Display:

Loading recipes...
Error State

Display:

Something went wrong.
Please try again.
Empty Result State

Display:

No recipes found.
Technologies
React
JavaScript
CSS
Fetch API
TheMealDB API
Folder Structure
src/
│
├── components/
│     ├── SearchBar.jsx
│     ├── RecipeList.jsx
│     ├── RecipeCard.jsx
│     ├── RecipeDetail.jsx
│     ├── Loading.jsx
│     └── ErrorMessage.jsx
│
├── api.js
├── App.jsx
├── App.css
└── main.jsx
Success Criteria
✅ User can search recipes by ingredient.
✅ Matching recipes are displayed.
✅ Clicking a recipe shows full details.
✅ Loading state is shown while fetching data.
✅ Error state is handled if the API request fails.
✅ Empty results are handled gracefully.
✅ Responsive and easy-to-use interface.

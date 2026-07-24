# 🍽️ Recipe Management API
A simple REST API built using **Node.js** and **Express.js** to perform CRUD (Create, Read, Update, Delete) operations on recipe data.
---
## 📌 Project Description
This project demonstrates the fundamentals of building RESTful APIs using Express.js. It allows users to manage recipes by retrieving, adding, updating, and deleting recipe information.
---
## 🚀 Features
- Get all recipes
- Get a recipe by ID
- Add a new recipe
- Update an existing recipe
- Delete a recipe
- JSON request and response handling
- Error handling for invalid recipe IDs
---
## 🛠️ Technologies Used
- Node.js
- Express.js
- JavaScript (ES Modules)
- Postman (API Testing)
---
## 📁 Project Structure
```
CPPD/
│
├── server.js
├── recipedetails.js
├── package.json
└── aiLog.md
```
---
## 📚 API Endpoints
### 1. Get All Recipes
**Method**
```
GET
```
**URL**
```
/recipe
```
Example:
```
GET http://localhost:3001/recipe
```
---
### 2. Get Recipe by ID
**Method**
```
GET
```
**URL**
```
/recipe/:id
```
Example:
```
GET http://localhost:3001/recipe/1
```
---
### 3. Add a New Recipe
**Method**
```
POST
```
**URL**
```
/recipe
```
Example Request Body
```json
{
    "name": "Pizza",
    "cuisine": "Italian",
    "time": "30 mins"
}
```
---
### 4. Update a Recipe
**Method**
```
PUT
```
**URL**
```
/recipe/:id
```
Example
```
PUT http://localhost:3001/recipe/1
```
Request Body
```json
{
    "name": "Veg Biryani",
    "time": "50 mins"
}
```
---
### 5. Delete a Recipe
**Method**
```
DELETE
```
**URL**
```
/recipe/:id
```
Example
```
DELETE http://localhost:3001/recipe/1
```
---
## 🧪 Testing using Postman
All API endpoints were tested using **Postman**.
Tested Operations:
- GET
- POST
- PUT
- DELETE
---
## 📮 API Testing Using Postman
The API was tested using Postman to verify all CRUD operations.
### 1. GET - Fetch All Recipes
- Method: `GET`
- URL:
  ```
  http://localhost:3001/recipe
  ```
- Click **Send**.
- Response: Returns the list of all recipes.
---
### 2. GET - Fetch Recipe by ID
- Method: `GET`
- URL:
  ```
  http://localhost:3001/recipe/1
  ```
- Replace `1` with any valid recipe ID.
- Click **Send**.
- Response: Returns the recipe with the specified ID.
---
### 3. POST - Add a New Recipe
- Method: `POST`
- URL:
  ```
  http://localhost:3001/recipe
  ```
- Select **Body** → **raw** → **JSON**.
- Enter the following JSON:
```json
{
    "name": "Pizza",
    "cuisine": "Italian",
    "time": "30 mins"
}
```
- Click **Send**.
- Response: `201 Created` with the newly added recipe.
---

### 4. PUT - Update an Existing Recipe

- Method: `PUT`
- URL:
  ```
  http://localhost:3001/recipe/1
  ```
- Select **Body** → **raw** → **JSON**.
- Enter the updated data:
```json
{
    "name": "Veg Biryani",
    "time": "50 mins"
}
```
- Click **Send**.
- Response: Returns the updated recipe.
---
### 5. DELETE - Delete a Recipe
- Method: `DELETE`
- URL:
  ```
  http://localhost:3001/recipe/1
  ```
- No request body is required.
- Click **Send**.
- Response: `204 No Content`, indicating the recipe has been deleted successfully.
---
## Verification
After performing POST, PUT, or DELETE operations, send a **GET** request to verify the changes.
Example:
```
GET http://localhost:3001/recipe
```

This confirms whether the recipe was added, updated, or removed successfully.
## 📄 Sample Recipe Data
```json
{
    "name": "Chicken Biryani",
    "cuisine": "Indian",
    "time": "45 mins"
}
```
---
## 📖 Learning Outcomes
Through this project, I learned:
- Express.js routing
- REST API development
- CRUD operations
- Route parameters
- Request body handling
- Express middleware (`express.json()`)
- HTTP status codes
- API testing using Postman


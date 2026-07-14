# Day 1
First HTML Code
A simple HTML Website that display "Hello World"

# Day 2
# Learned

Learned About
tag, element, and attribute
tag: A tag is a key word
element: Element is the whole thing (Whole Line)
attribute: Extra information inside the opening tag
meta: Meta mean Data about the date

Semantic Tag:
header, nav, main, section, artical, footer, 

Form: its need a matching lables and input pairs

# Personal Portfolio
A simple personal portfolio website built using HTML. It showcases my profile, projects, and contact information.
##Features
- Home section
- About Me
- Projects
- Contact Form
- Social Media Links


# Day 3 - CSS, Flexbox & Grid

## What I Learned

Today I learned how to style web pages using CSS. I learned about CSS Selectors, the Box Model, Flexbox, CSS Grid, Responsive Design, and AI Debugging techniques.

### CSS Selectors

* Element Selector (`h1`)
* Class Selector (`.card`)
* ID Selector (`#hero`)
* Descendant Selector (`nav a`)

### Box Model

Every HTML element is a box made of:

* Content
* Padding
* Border
* Margin

### Flexbox

Flexbox is used to arrange items in one direction (row or column).

Important properties:

* `display: flex`
* `justify-content`
* `align-items`

### CSS Grid

Grid is used to arrange items in rows and columns.

Important properties:

* `display: grid`
* `grid-template-columns`
* `gap`

### Responsive Design

I learned how to make websites work on mobile, tablet, and desktop screens using media queries.

Example:

```css
@media (min-width: 600px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### AI Debugging

Before sharing code with AI:

1. Explain what you expected.
2. Explain what actually happened.
3. Share only the related code.



# Day 4 - JavaScript Fundamentals

## What I Learned

Today I learned the basics of JavaScript and how it makes web pages interactive. I learned about variables, data types, functions, control flow, loops, DOM basics, and event handling.

### What is JavaScript?

JavaScript is a programming language that adds interactivity to web pages. It can change content, respond to user actions, and update the page without reloading.

### Variables

Variables are used to store data.

Types of variables:

* `const` – Value cannot be changed.
* `let` – Value can be changed.
* `var` – Older way of declaring variables (not recommended).

### Data Types

I learned the basic JavaScript data types:

* String
* Number
* Boolean
* Array
* Object
* Null and Undefined

### Functions

Functions are reusable blocks of code that perform a specific task.

Example:

* Function Declaration
* Arrow Function
* Parameters
* Return Value

### Control Flow

Control flow helps the program make decisions.

Examples:

* `if`
* `else if`
* `else`
* Ternary Operator

### Loops

Loops repeat a block of code multiple times.

Examples:

* `for` loop
* `for...of` loop

### DOM Basics

The DOM (Document Object Model) allows JavaScript to access and change HTML elements.

Common methods:

* `querySelector()`
* `textContent`
* `classList`
* `addEventListener()`

### Event Handling

JavaScript can respond to user actions such as:

* Click
* Input
* Submit
* Keydown



# Day 5 – DOM in Depth & Git

## What I Learned
* Creating HTML elements using JavaScript
* Adding and removing elements from the DOM
* DOM traversal (parent, child, and sibling elements)
* Handling events like click, input, and submit
* Using `preventDefault()` to stop form reload
* Event delegation for handling multiple elements with one event listener
* Creating and managing Git branches
* Publishing a website using GitHub Pages
* Using AI Rubber Duck Debugging to understand and solve coding problems
## Technologies
* HTML
* CSS
* JavaScript
* Git
* GitHub

This project helped me improve my JavaScript, DOM manipulation, and Git skills.



# Day 6 - Modern JavaScript & Async

## What I Learned

Today I learned modern JavaScript features and asynchronous programming. I learned about destructuring, spread and rest operators, optional chaining, nullish coalescing, ES Modules, Promises, async/await, and the Fetch API.

### Destructuring

Destructuring is a simple way to extract values from objects and arrays.

Examples:

* Object Destructuring
* Array Destructuring
* Renaming Variables
* Default Values

### Spread and Rest Operators

The `...` operator has two different uses.

**Spread Operator**

* Copy Arrays
* Merge Objects
* Pass Array Elements as Function Arguments

**Rest Operator**

* Collect Function Arguments
* Collect Remaining Object Properties

### Optional Chaining

Optional Chaining (`?.`) safely accesses nested object properties without causing errors if a value is missing.

### Nullish Coalescing

The Nullish Coalescing operator (`??`) provides a default value when a variable is `null` or `undefined`.

### ES Modules

ES Modules help organize JavaScript code into multiple files.

Examples:

* `export`
* `import`
* `type="module"`

### Promises

Promises handle asynchronous operations and represent a value that will be available in the future.

Promise States:

* Pending
* Fulfilled
* Rejected

Common Methods:

* `.then()`
* `.catch()`
* `.finally()`

### Async/Await

`async` and `await` make asynchronous code easier to read and write.

I learned how to:

* Create Async Functions
* Use `await` with Fetch
* Handle Errors using `try...catch`

### Fetch API

The Fetch API is used to request data from a server or public API.

I learned how to:

* Fetch Data
* Convert Response to JSON
* Display Data
* Handle API Errors

### Loading and Error Handling

A good web application should always handle different UI states.

Examples:

* Loading State
* Success State
* Error State



# Day 7 – Working with APIs & JSON

## What I Learned

Today I learned how to work with real APIs and JSON data in JavaScript. I learned how REST APIs work, how to read API documentation, access nested JSON data, handle errors properly, and combine multiple APIs into one application.

### REST API Fundamentals

I learned the basics of REST APIs and HTTP.

Topics covered:

* REST API
* Resources and URLs
* HTTP Methods
  * GET
  * POST
  * PUT
  * DELETE
* HTTP Status Codes
  * 200 – OK
  * 404 – Not Found
  * 500 – Server Error

### Reading API Documentation

I learned how to understand an API before writing code.

I learned how to:

* Find the API endpoint
* Read request parameters
* Understand the JSON response
* Test an API URL in the browser

### Working with JSON

I learned how to read and access nested JSON data.

Examples:

* Accessing Object Properties
* Accessing Nested Objects
* Accessing Arrays
* Optional Chaining (`?.`)
* Nullish Coalescing (`??`)

### Error Handling

I learned how to make applications more reliable by handling errors correctly.

I learned how to:

* Use `try...catch`
* Check `response.ok`
* Handle HTTP errors
* Handle Network errors
* Show user-friendly error messages
* Display Loading, Success, and Error states

### Working with Multiple APIs

I learned how to combine two APIs in one application.
Example:
* Get a city's latitude and longitude using a Geocoding API
* Send the coordinates to a Weather API
* Display the current weather information

### AI Verification

I learned that AI can help explain API documentation and generate code, but I should always verify the results by checking the official API documentation.


# Student Management — Full Code Explanation

## What this app does

A **teacher-only** student management system. There is no student login — students are just data records. The rules:

1. A teacher signs up and logs in.
2. Once logged in, that teacher can add, view, edit, and delete student records.
3. Every student belongs to exactly one teacher (`teacherId` on the student). A teacher can only ever see or touch **their own** students — never another teacher's.
4. Everything is protected by a JWT (JSON Web Token): no valid token, no access to student data.

## How the code works, at a high level

The app has two halves that run as two separate processes on two separate ports:

- **Backend** (`student-management/`, port `3002`) — a Node.js + Express REST API, using MongoDB (via Mongoose) for storage. It exposes routes to sign up/log in teachers and to create/read/update/delete (CRUD) students.
- **Frontend** (`frontend/`, port `5173`) — a Vite + React single-page app. It renders a login/signup form, and once logged in, a dashboard for managing students. It talks to the backend purely over HTTP (`fetch`), never touching the database directly.

**The overall flow:**

```
Browser (React app)
   │  fetch() with JSON body / Authorization header
   ▼
Express server (server.js)
   │  cors() → express.json() → [requiredAuth if protected] → route handler
   ▼
Mongoose models (Studentschema.js / Teacher/teacher.js)
   ▼
MongoDB (stores teachers and students as documents)
```

**Authentication, specifically:**

1. `POST /teachers/signup` — hashes the password with bcrypt (so the real password is never stored) and saves a new `Teacher` document.
2. `POST /teachers/login` — checks the email/password, and if correct, signs a JWT containing `{ teacherId, email }`. This token is handed back to the browser.
3. The browser stores that token (`localStorage`) and attaches it to every future request as an `Authorization: Bearer <token>` header.
4. On the backend, the `requiredAuth` middleware runs before any student route. It verifies the token's signature, and if valid, attaches the decoded `{ teacherId, email }` onto `req.teacher` so the route handler knows exactly who's asking.
5. Every student route then filters or sets `teacherId: req.teacher.teacherId` — this single pattern is what enforces "you only see your own students," on every read, write, update, and delete.

Below is a file-by-file, line-by-line breakdown of exactly how that's implemented.

---

## 1. `Studentschema.js` — the Student data shape

```js
import mongoose from "mongoose";
```
Line 1: imports Mongoose, the library that talks to MongoDB and lets us define a schema (a blueprint for what a "student" document looks like).

```js
const studentSchema = new mongoose.Schema(
```
Line 3: starts defining the schema object.

```js
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
```
Lines 4-9: `name` must be a string, is required (signup/creation fails without it), and `trim: true` strips leading/trailing whitespace automatically.

```js
        age: {
            type: Number,
            required: true
        },
```
Lines 10-13: `age` must be a number and is required.

```js
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
```
Lines 14-19: `email` is a required string, `unique: true` means MongoDB won't allow two students with the same email, and it's trimmed.

```js
        course: {
            type: String,
            required: true,
            trim: true
        },
```
Lines 20-24: `course` — same as `name`, required trimmed string.

```js
        teacherId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"Teacher",
            required: true
        }
```
Lines 25-29: This is the field that links each student to the teacher who created them. `ObjectId` stores a MongoDB document ID; `ref: "Teacher"` tells Mongoose that ID points to a document in the `Teacher` collection (lets you `.populate()` it later if needed). `required: true` — every student must belong to a teacher.

```js
    },
    {
        timestamps: true
    }
);
```
Lines 30-34: closes the field definitions, then `timestamps: true` tells Mongoose to auto-add and auto-update `createdAt` and `updatedAt` fields on every document.

```js
const Student = mongoose.model("students", studentSchema);

export default Student;
```
Lines 36-38: compiles the schema into a usable Model called `Student`, backed by MongoDB's `students` collection, and exports it so other files can import and use it (`Student.find()`, `Student.create()`, etc.).

**Note:** there is no `password` field here — students never log in, so they don't need credentials. Only teachers authenticate; students are just data records a teacher manages.

---

## 2. `Teacher/teacher.js` — the Teacher data shape

```js
import mongoose from "mongoose";
const teacherSchema=new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        email:{
            type: String,
            required:true,
            unique:true,
            trim:true
        },
        password: {
            type: String,
            required:true
        }
    },
    {
        timestamps: true
    }
);
const Teacher = mongoose.model("Teacher",teacherSchema);
export default Teacher;
```
Same pattern as the student schema, but simpler: `name`, `email` (unique), and `password` (required — this **is** stored, because teachers log in). The password here is stored as a bcrypt **hash**, not plain text — see `Teacher/signup.js` below for where that hashing happens. `mongoose.model("Teacher", teacherSchema)` creates the `Teacher` model, backed by MongoDB's `teachers` collection.

---

## 3. `Teacher/signup.js` — creating a new teacher account

```js
import express from "express";
import bcrypt from "bcryptjs";
import Teacher from "./teacher.js";
const router = express.Router();
```
Imports Express, `bcryptjs` (for password hashing), and the `Teacher` model. `express.Router()` creates a mini, mountable set of routes (this router only knows about `/signup`; `server.js` decides what prefix it's mounted under — `/teachers`).

```js
router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;
```
Defines a `POST /signup` handler. Destructures `name`, `email`, `password` out of the JSON body the client sent.

```js
        const existingTeacher = await Teacher.findOne({
            email
        });

        if (existingTeacher) {
            return res.status(400).json({
                error: "Teacher already exists"
            });
        }
```
Looks up whether a teacher with this email already exists. If so, stops and responds `400 Bad Request` — you can't sign up twice with the same email.

```js
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );
```
Hashes the plain-text password using bcrypt with a "cost factor" of 10 (how many times the hashing algorithm loops — higher is slower but more secure against brute-force). The plain password is **never** stored.

```js
        const teacher = await Teacher.create({
            name,
            email,
            password: hashedPassword
        });
```
Creates and saves a new `Teacher` document in MongoDB, storing the **hashed** password.

```js
        res.status(201).json({
            message: "Teacher signup successful",
            teacher: {
                id: teacher._id,
                name: teacher.name,
                email: teacher.email
            }
        });
```
Responds `201 Created` with a success message and the new teacher's public info — deliberately **excluding** the password hash from the response.

```js
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
export default router;
```
If anything throws (e.g. a DB error), responds `500 Internal Server Error` with the error message. Exports the router so `server.js` can mount it.

---

## 4. `Teacher/login.js` — authenticating a teacher

```js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Teacher from "./teacher.js";
const router = express.Router();
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const teacher = await Teacher.findOne({
            email
        });
        if (!teacher) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }
```
Also imports `jsonwebtoken` (for issuing login tokens). On `POST /login`, looks up the teacher by email. If none found, responds `401 Unauthorized` — deliberately the same generic "Invalid credentials" message whether the email doesn't exist or the password is wrong, so an attacker can't tell which one is true (a security best practice).

```js
        const isMatch = await bcrypt.compare(
            password,
            teacher.password
        );
        if (!isMatch) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }
```
`bcrypt.compare` hashes the submitted password the same way and checks it against the stored hash — you can never "unhash" a password, only re-hash and compare. If it doesn't match, `401` again.

```js
        const token = jwt.sign(
            {
                teacherId: teacher._id,
                email: teacher.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );
```
Credentials are valid — issues a JSON Web Token. The token's payload contains `teacherId` and `email` (not the password). It's signed with `JWT_SECRET` (a private key from `.env`) so it can't be forged, and set to expire in 7 days.

```js
        res.status(200).json({
            message: "Login successful",
            token
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
export default router;
```
Sends the token back to the client with `200 OK`. From here on, the client attaches this token to every request that needs to prove "I am this logged-in teacher."

---

## 5. `authMiddleware.js` — protecting routes (`requiredAuth`)

```js
import jwt from "jsonwebtoken";
const requiredAuth =(req,res,next) => {
```
Defines Express middleware — a function that runs **before** a route handler, with the power to stop the request (by not calling `next()`) or let it continue.

```js
    const authHeader=req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            error:"No Token Provided"
        });
    }
```
Reads the `Authorization` header from the incoming request. If it's missing entirely, immediately rejects with `401`.

```js
    const token=authHeader.split(" ")[1];
```
The header arrives as the string `"Bearer <token>"`. Splitting on the space and taking index `[1]` extracts just the token part.

```js
    try{
        const payload=jwt.verify(
            token, process.env.JWT_SECRET
        );
        req.teacher = payload;
        next();
```
`jwt.verify` checks the token's signature against `JWT_SECRET` and confirms it hasn't expired. If valid, it decodes the payload (`{ teacherId, email }` from login) and attaches it to `req.teacher`, so every later route handler can read `req.teacher.teacherId` to know **who** is making the request. `next()` passes control to the actual route handler.

```js
    }catch (error){
        return res.status(401).json({
            error:"Invalid or Expired token"
        });
    }
};
export default requiredAuth;
```
If verification throws (bad signature, tampered token, expired), rejects with `401`. Exported so `server.js` can apply it to any route that needs a logged-in teacher.

---

## 6. `server.js` — the main Express app

```js
import express from "express";
import mongoose from "mongoose";
import Student from "./Studentschema.js";
import requiredAuth from "./authMiddleware.js";
import signupRouter from "./Teacher/signup.js";
import loginRouter from "./Teacher/login.js";
import cors from "cors";
import "dotenv/config";
```
Imports Express, Mongoose, the `Student` model, the auth middleware, the two teacher routers, `cors` (allows the browser frontend on a different port to call this API), and `dotenv/config` (loads variables from `.env` into `process.env` as a side effect of importing it).

```js
const app = express();
app.use(cors());
app.use(express.json());
```
Creates the Express app. `app.use(cors())` applies CORS to every route — without this, a browser running the React app on `localhost:5173` would be blocked from calling this API on `localhost:3002`. `app.use(express.json())` lets Express automatically parse incoming JSON request bodies into `req.body`.

```js
app.use("/teachers", signupRouter);
app.use("/teachers", loginRouter);
```
Mounts both teacher routers under the `/teachers` prefix. Since `signupRouter` defines `POST /signup` and `loginRouter` defines `POST /login`, the full paths become `POST /teachers/signup` and `POST /teachers/login`.

```js
mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Connection Error:", err.message));

mongoose.connection.on("error", (err) => console.log("MongoDB Runtime Error:", err.message));
mongoose.connection.on("disconnected", () => console.log("MongoDB Disconnected"));
```
Connects to MongoDB using the URI from `.env`. `serverSelectionTimeoutMS: 5000` means it gives up trying to reach the DB after 5 seconds and reports an error instead of hanging forever. The two `.on(...)` listeners just log runtime connection issues (e.g. the DB drops mid-session) so you can see them in the terminal.

```js
// Get All Students Belonging To The Logged-In Teacher
app.get("/students", requiredAuth, async (req, res) => {
    try {
        const students = await Student.find({ teacherId: req.teacher.teacherId });
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
```
Route: `GET /students`. `requiredAuth` runs first — if there's no valid token, the request never reaches this handler. Inside, `req.teacher.teacherId` is the ID decoded from the token (set by the middleware). `Student.find({ teacherId: ... })` fetches **only** students whose `teacherId` matches the logged-in teacher — this is the core of "each teacher only sees their own students." Responds `200` with the array, or `500` on a DB error.

```js
// Get Student By ID (only if it belongs to the logged-in teacher)
app.get("/students/:id", requiredAuth, async (req, res) => {
    try {
        const student = await Student.findOne({
            _id: req.params.id,
            teacherId: req.teacher.teacherId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found..."
            });
        }

        res.status(200).json(student);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
```
Route: `GET /students/:id` — `:id` is a URL parameter, available as `req.params.id`. Looks for a student matching **both** that `_id` and the logged-in teacher's `teacherId` — so even if you guess another teacher's student ID, the query returns nothing (`404`), because ownership is checked in the same query, not as an afterthought.

```js
// Create Student (entered by the logged-in teacher)
app.post("/students", requiredAuth, async (req, res) => {
    try {
        const { name, age, email, course } = req.body;
        const student = new Student({
            name,
            age,
            email,
            course,
            teacherId: req.teacher.teacherId
        });
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});
```
Route: `POST /students`. Pulls only the four expected fields out of the request body (deliberately **ignoring** anything else the client might send, like a `teacherId` — that's set from the verified token instead, so a client can never assign a student to someone else's account). Builds a new `Student`, sets `teacherId` from `req.teacher.teacherId`, saves it, and returns the saved document with `201 Created`. A validation error (e.g. missing `name`) returns `400`.

```js
// Update Student (only if it belongs to the logged-in teacher)
app.put("/students/:id", requiredAuth, async (req, res) => {
    try {
        const { name, age, email, course } = req.body;

        const updatedStudent = await Student.findOneAndUpdate(
            { _id: req.params.id, teacherId: req.teacher.teacherId },
            { name, age, email, course },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                error: "Student Not Found..."
            });
        }

        res.status(200).json(updatedStudent);

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});
```
Route: `PUT /students/:id`. `findOneAndUpdate`'s first argument is the filter — again both `_id` **and** `teacherId` must match, so you can only update your own students. The second argument is the new field values. `{ new: true }` makes Mongoose return the document **after** the update (not before); `runValidators: true` re-applies the schema's validation rules (e.g. `required`) on update. If no matching document was found, `404`.

```js
// Delete Student (only if it belongs to the logged-in teacher)
app.delete("/students/:id", requiredAuth, async (req, res) => {
    try {

        const deletedStudent = await Student.findOneAndDelete({
            _id: req.params.id,
            teacherId: req.teacher.teacherId
        });

        if (!deletedStudent) {
            return res.status(404).json({
                error: "Student Not Found..."
            });
        }

        res.status(204).send();

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
```
Route: `DELETE /students/:id`. Same ownership-checked filter as above. `204 No Content` is the conventional response for a successful delete — there's nothing to send back, so no JSON body.

```js
app.listen(3002, () => {
    console.log(`Server Running on Port: http://localhost:3002`);
});
```
Starts the HTTP server listening on port `3002`, logging a confirmation message once it's up.

---

## 7. Frontend — `frontend/src/App.jsx`

```jsx
import { useState } from "react";
import LoginForm from "./LoginForm";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return token ? (
    <Dashboard token={token} onLogout={() => setToken(null)} />
  ) : (
    <LoginForm onLogin={setToken} />
  );
}

export default App;
```
- `useState(localStorage.getItem("token"))`: on first render, reads whatever token is already saved in the browser's `localStorage` (so refreshing the page doesn't log you out).
- The ternary `token ? <Dashboard .../> : <LoginForm .../>` is the entire app's logged-in/logged-out logic: got a token → show the student dashboard; no token → show the login form.
- `onLogin={setToken}`: passed down to `LoginForm` so that once login succeeds, it can update `App`'s state, which re-renders and switches to the `Dashboard`.
- `onLogout={() => setToken(null)}`: passed to `Dashboard` so its Logout button can clear the token from state (switching back to `LoginForm`).

---

## 8. Frontend — `frontend/src/LoginForm.jsx`

```jsx
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
```
`import.meta.env.VITE_API_URL` reads the `VITE_API_URL` value from `frontend/.env` (Vite only exposes env variables to the browser if their name starts with `VITE_`). This is `http://localhost:3002` — the backend's address, kept in one place instead of hardcoded everywhere.

```jsx
export default function LoginForm({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
```
One component handles both signup and login, toggled by `isSignup`. Each form field is its own piece of state; `error` holds a message to display; `loading` disables the submit button while a request is in flight.

```jsx
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
```
`e.preventDefault()` stops the browser's default behavior of reloading the page on form submit — critical, since without it the fetch below would never get a chance to run properly.

```jsx
    const endpoint = isSignup ? "/teachers/signup" : "/teachers/login";
    const body = isSignup ? { name, email, password } : { email, password };
```
Picks which backend route to call and what data to send, based on which mode the form is in.

```jsx
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
```
Sends a `POST` request to the backend with the form data as a JSON string. `Content-Type: application/json` tells the server how to parse the body (matches `express.json()` in `server.js`). Parses the JSON response.

```jsx
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }
```
`res.ok` is `true` only for 2xx status codes. If the backend responded with an error status (e.g. `400`/`401`), shows the backend's error message and stops here.

```jsx
      if (isSignup) {
        setIsSignup(false);
        setError("Signup successful. Please log in.");
        setLoading(false);
        return;
      }
```
After a successful **signup**, switches the form back to login mode with a confirmation message — signup doesn't return a usable session token in this API design, so the teacher logs in separately right after.

```jsx
      localStorage.setItem("token", data.token);
      onLogin(data.token);
    } catch (err) {
      setError("Could not reach the server");
    }
    setLoading(false);
  }
```
After a successful **login**, saves the JWT (`data.token`, exactly what `jwt.sign()` produced in `Teacher/login.js`) into `localStorage`, then calls `onLogin(data.token)` to update `App`'s state and switch to the dashboard. The `catch` handles network failures (e.g. backend not running at all — `fetch` itself throws rather than resolving).

```jsx
  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Teacher {isSignup ? "Signup" : "Login"}</h1>

        {isSignup && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}
```
`onSubmit={handleSubmit}` wires the form to the function above. The Name field only renders when `isSignup` is true (`&&` short-circuit rendering) — login doesn't need a name. Each input is a **controlled component**: its displayed value always comes from React state (`value={name}`), and every keystroke updates that state (`onChange`), keeping the UI and the JS variable in sync.

```jsx
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
        </button>
```
Email and password fields, same controlled pattern. The submit button is disabled while `loading` is true (prevents double-submitting), and its label changes based on state.

```jsx
        {error && <p className="auth-message">{error}</p>}

        <p className="auth-toggle">
          {isSignup ? "Already have an account?" : "Need an account?"}{" "}
          <button type="button" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </form>
    </div>
  );
}
```
Shows the error message only if one exists. The bottom toggle button flips `isSignup` (switching the form's mode) and clears any old error. `type="button"` is important here — without it, this button would also try to submit the form.

---

## 9. Frontend — `frontend/src/Dashboard.jsx`

```jsx
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const emptyForm = { name: "", age: "", email: "", course: "" };
```
`emptyForm` is a reusable blank shape for the add/edit student form, used both as the initial state and to reset the form after submitting.

```jsx
export default function Dashboard({ token, onLogout }) {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
```
`students` holds the list fetched from the backend. `form` holds the current values typed into the add/edit form. `editingId` is `null` when adding a new student, or a student's `_id` when editing an existing one — this single variable decides the form's mode.

```jsx
  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };
```
A reusable headers object for any request that both sends JSON **and** needs authentication — built once per render from the `token` prop passed down from `App`.

```jsx
  async function loadStudents() {
    const res = await fetch(`${API_URL}/students`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.status === 401) {
      onLogout();
      return;
    }
    const data = await res.json();
    setStudents(data);
  }
```
Fetches `GET /students`, attaching the token in the `Authorization` header exactly as `authMiddleware.js` expects (`"Bearer " + token`). If the backend responds `401` (token missing/expired/invalid), automatically logs the user out via `onLogout()` instead of showing a broken empty dashboard. Otherwise stores the returned array in state.

```jsx
  useEffect(() => {
    loadStudents();
  }, []);
```
`useEffect` with an empty dependency array `[]` runs its callback exactly once, right after the component first renders — this is what triggers the initial student list fetch when the dashboard first appears.

```jsx
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const payload = { ...form, age: Number(form.age) };
    const url = editingId ? `${API_URL}/students/${editingId}` : `${API_URL}/students`;
    const method = editingId ? "PUT" : "POST";
```
On form submit: `{ ...form, age: Number(form.age) }` copies all form fields but converts `age` from a string (what HTML inputs always produce) to an actual number (matching the schema's `type: Number`). Whether this is an add or an edit — and which URL/HTTP method to use — is decided entirely by whether `editingId` is set.

```jsx
    const res = await fetch(url, {
      method,
      headers: authHeaders,
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Could not save student");
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    loadStudents();
  }
```
Sends the request (`POST` to create or `PUT` to update, reusing the same handler). On success, resets the form back to blank, exits edit mode, and re-fetches the student list so the table reflects the change.

```jsx
  function startEdit(student) {
    setEditingId(student._id);
    setForm({
      name: student.name,
      age: student.age,
      email: student.email,
      course: student.course
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }
```
`startEdit`: clicking "Edit" on a row pre-fills the form with that student's current data and remembers their `_id`, switching the form into edit mode. `cancelEdit`: backs out of edit mode without saving.

```jsx
  async function handleDelete(id) {
    if (!confirm("Delete this student?")) return;
    await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    loadStudents();
  }
```
`confirm(...)` is the browser's built-in yes/no popup — if the teacher cancels, nothing happens. Otherwise sends `DELETE /students/:id` with the auth header, then refreshes the list.

```jsx
  function handleLogout() {
    localStorage.removeItem("token");
    onLogout();
  }
```
Clears the saved token from `localStorage` and tells `App` to forget it too (via the `onLogout` prop), which flips the app back to the login screen.

```jsx
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>My Students</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>
```
The page header with a Logout button wired to `handleLogout`.

```jsx
      <form className="student-form" onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
```
The add/edit form. Each field is controlled, reading from and writing into the single `form` state object. `{ ...form, name: e.target.value }` copies all other fields and overwrites just `name` — the standard React pattern for updating one property of an object in state without losing the rest.

```jsx
        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          required
        />
        <button type="submit">{editingId ? "Update Student" : "Add Student"}</button>
        {editingId && (
          <button type="button" onClick={cancelEdit}>Cancel</button>
        )}
      </form>
```
Age/Email/Course fields, same pattern. The submit button's label reflects add-vs-edit mode. The Cancel button only appears while editing.

```jsx
      {error && <p className="auth-message">{error}</p>}

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Course</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => startEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="5">No students yet. Add one above.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
```
Renders the students table. `students.map(...)` turns the array into one `<tr>` per student; `key={s._id}` is required by React to efficiently track which row is which across re-renders (must be a stable, unique value — MongoDB's `_id` fits perfectly). Each row has Edit/Delete buttons wired to the functions above. If the array is empty, shows a placeholder row instead of a blank table.

---

## How a request flows end to end (example: adding a student)

1. Teacher fills the "Add Student" form in the browser and clicks submit.
2. `Dashboard.jsx`'s `handleSubmit` fires, builds a `payload`, and calls `fetch(POST /students)` with `Authorization: Bearer <token>`.
3. The browser sends the request to `http://localhost:3002/students`.
4. `server.js`'s `cors()` middleware allows the cross-origin request through.
5. `express.json()` parses the JSON body into `req.body`.
6. `requiredAuth` (`authMiddleware.js`) verifies the token, attaches `req.teacher = { teacherId, email }`.
7. The `POST /students` handler builds a new `Student` with `teacherId: req.teacher.teacherId` and saves it to MongoDB via Mongoose.
8. The saved document comes back as JSON with `201 Created`.
9. Back in `Dashboard.jsx`, `loadStudents()` re-fetches the list, and React re-renders the table with the new row.

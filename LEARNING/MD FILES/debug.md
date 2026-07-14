# Day 5 HomeWork - 07/07/2026

# Ai Prompt

I am testing it myself but I probably only thought of the happy path. Please list 8 edge cases and error scenarios I should test manually — such as network failure, empty array response, malformed JSON, very slow response, etc. For each one, tell me what to do in my browser to simulate it and what my UI should show. Do not rewrite my code — I just want the test list."

Show more
Here are 8 edge cases worth testing manually, based on how your fetchPhoto()/loadPhoto() and try/catch are wired up:

# 8 Edge Casse

1. Complete network failure (offline)
Simulate: DevTools → Network tab → set the throttling dropdown to "Offline," then reload the page.
Expected: fetch rejects with a TypeError ("Failed to fetch"), which your catch block handles — you should see the red "Could Not Load Photo." message, and console.error should log the error.


2. HTTP error status (404/500)
Simulate: temporarily change the URL in api.js to a nonexistent path (e.g. /photosxxxx), or point it at a service that returns a 500, then reload.
Expected: response.ok is false, so your code throws Error(response.status), caught in the outer catch — same red error message should appear. Worth confirming the console log shows the status code, not something cryptic.

3. Empty array response
Simulate: change _limit=3 to _limit=0 in the URL and reload (jsonplaceholder will happily return []).
Expected: no error is thrown — [].map().join() returns "", so container.innerHTML becomes empty. You'll likely see just the empty bordered grid with no "loading" text and no error message. This is worth checking deliberately, since right now there's no explicit "no photos found" state — it may look like a silent failure to a user.

4. Malformed JSON body
Simulate: DevTools → Network tab → find the photos?_limit=3 request → right-click → "Override content" (Chrome's local overrides feature) → edit the saved response to break the JSON syntax (e.g. delete a closing bracket) → reload.
Expected: response.json() throws a SyntaxError, caught by your catch block, showing the red error message.

5. Very slow / stalled response
Simulate: DevTools → Network tab → throttling dropdown → "Slow 3G," or create a custom profile with several seconds of added latency. Reload.
Expected: the "loading..." text should stay visible the whole time the request is pending, then swap cleanly to the photo grid once it resolves — check there's no flash of unstyled content or premature error.

6. CORS-blocked request
Simulate: temporarily point the fetch URL at a domain that doesn't send CORS headers for your origin (or open the HTML file directly via file:// instead of a local server).
Expected: the browser blocks the response before your code sees it, fetch rejects with a TypeError, caught by catch, red error message shown — but check the console for the distinct CORS policy warning alongside your own logged error, so you can tell the two failure modes apart later if needed.

7. Unexpected response shape (not an array)
Simulate: using the same "Override content" trick as #4, replace the response body with a JSON object instead of an array, e.g. {"error":"nope"} or null.
Expected: photos.map is not a function, throws a TypeError inside the try block, still caught by your catch — red error message should appear rather than a crash/blank page.

8. Broken image URLs
Simulate: DevTools → Network tab → right-click any picsum.photos request → "Block request URL" (or block the whole domain), then reload.
Expected: since image loading failures don't touch your try/catch, the photo cards and titles should still render normally — you'll just see broken-image icons in place of the pictures. Worth noting there's no onerror fallback on the <img> tags, so that's the "expected" broken state, not a bug to chase.

# Day 9 - Todo List Bug Log - 07/10/2026
 
## Bug 1: TaskForm never sent the new task to App

File: `LEARNING/DAY 9/todo-list/src/TaskForm.jsx`

Symptom: `App.jsx` passed `onAddTask={addTask}` into `TaskForm`, but the form ignored it. Typing a task and clicking "ADD TASK" only cleared the input — nothing was ever added to the `tasks` state.

**Before:**
```jsx
function TaskForm(){
    const [task,setTask]=useState("");
    function submit(event){
        event.preventDefault();
        console.log(task);
        setTask("");
    }
```

**After:**
```jsx
function TaskForm({ onAddTask }){
    const [task,setTask]=useState("");
    function submit(event){
        event.preventDefault();
        onAddTask(task);
        setTask("");
    }
```

Fix: destructure `onAddTask` from props, and call it with the current `task` value instead of just logging it.

## Bug 2: TaskItem crashed on render (undefined variable + wrong recursion)

File: `LEARNING/DAY 9/todo-list/src/TaskItem.jsx`

Symptom: `TaskItem` is meant to render one task's text, but it tried to `.map()` over a value and recursively render itself, throwing a `ReferenceError`/`TypeError` as soon as any task existed.

**Before:**
```jsx
function TaskItem({ task }){
    return(
        <div>
            {TaskSignal.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}
```

**After:**
```jsx
function TaskItem({ task }){
    return(
        <div>
            {task}
        </div>
    );
}
```

Fix: `TaskList.jsx` already loops over all tasks and passes each one's text down as the `task` prop (`task={task.text}`), so `TaskItem` just needs to render that string directly — no loop or recursion needed inside it.


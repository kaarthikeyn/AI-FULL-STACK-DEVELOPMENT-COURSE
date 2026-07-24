# Test Suite Explanation — todo-list

This project uses **Vitest** (a Jest-compatible test runner built for Vite)
and **React Testing Library (RTL)** to test the components. The syntax —
`describe`, `it`, `expect` — is identical to Jest, so everything from Day 16
applies directly.

Run all tests: `npm test`
Watch mode: `npm run test:watch`

---

## Setup pieces (not tests themselves)

### `vite.config.js` — `test` block
```js
test: {
  environment: 'jsdom',
  setupFiles: './src/setupTests.js',
  globals: true,
}
```
- `environment: 'jsdom'` — tests run in a fake browser (DOM) instead of Node,
  so `render()` has a `document` to attach to.
- `setupFiles` — runs `setupTests.js` before every test file.
- `globals: true` — lets you use `describe`/`it`/`expect` without importing
  them in every file (Jest does this by default).

### `src/setupTests.js`
```js
import '@testing-library/jest-dom';
```
Adds extra matchers like `.toBeInTheDocument()` and `.toBeChecked()` that
plain Vitest doesn't ship with.

---

## `TaskItem.test.jsx` — render test

```js
render(<TaskItem task="Do Two Code Daily" />);
expect(screen.getByText("Do Two Code Daily")).toBeInTheDocument();
```
- `render(...)` mounts the component into the fake DOM.
- `screen.getByText(...)` searches that DOM for an element containing the
  given text — this is how RTL finds things, the same way a user would look
  at the screen.
- `.toBeInTheDocument()` — the assertion: fails the test if the text isn't
  found.

This is a pure **render test**: give the component a prop, check what it
displays. No clicking, no logic.

---

## `TaskList.test.jsx` — render test with multiple items

```js
const tasks = [
  { id: 1, text: "Do Two Code Daily" },
  { id: 2, text: "Walk the dog" },
];
render(<TaskList tasks={tasks} />);
expect(screen.getByText("Do Two Code Daily")).toBeInTheDocument();
expect(screen.getByText("Walk the dog")).toBeInTheDocument();
```
Same idea as `TaskItem`, but checks that `TaskList` correctly loops over an
array and renders **every** item (not just the first one).

```js
render(<TaskList tasks={[]} />);
expect(screen.queryByText(/./)).not.toBeInTheDocument();
```
- `queryByText` is the "safe" sibling of `getByText` — it returns `null`
  instead of throwing when nothing matches, which is what you want when
  you're asserting something is *absent*.
- `/./` is a regex meaning "any single character" — i.e. "any text at all."
- Together this checks: an empty `tasks` array renders no visible text.

---

## `TaskForm.test.jsx` — form interaction tests

This file tests the form's behavior by simulating what a user does: typing
and clicking.

```js
const onAddTask = vi.fn();
render(<TaskForm onAddTask={onAddTask} />);

fireEvent.change(screen.getByPlaceholderText("Enter A Task"), {
  target: { value: "Walk the dog" },
});
fireEvent.click(screen.getByText("ADD TASK"));

expect(onAddTask).toHaveBeenCalledWith("Walk the dog");
```
- `vi.fn()` — Vitest's mock function (same idea as Jest's `jest.fn()`). It
  records every call made to it so we can inspect them later, without
  needing a real `onAddTask` implementation.
- `fireEvent.change(...)` — simulates typing into the input by directly
  setting its `value`.
- `fireEvent.click(...)` — simulates clicking the "ADD TASK" button, which
  submits the form.
- `.toHaveBeenCalledWith("Walk the dog")` — confirms the mock was called
  with exactly that argument, proving the form correctly read the typed
  value and passed it up via `onAddTask`.

```js
it("clears the input after a successful submit", () => { ... });
```
Same setup, but instead of checking the mock, it checks `input.value === ""`
afterward — confirming the form resets itself once a task is added.

```js
it("does not call onAddTask when the input is empty", () => {
  ...
  fireEvent.click(screen.getByText("ADD TASK"));
  expect(onAddTask).not.toHaveBeenCalled();
});

it("does not call onAddTask when the input is only whitespace", () => {
  fireEvent.change(..., { target: { value: "   " } });
  fireEvent.click(screen.getByText("ADD TASK"));
  expect(onAddTask).not.toHaveBeenCalled();
});
```
These are the **unhappy path** tests — clicking "ADD TASK" with nothing (or
only spaces) typed should be silently ignored, matching the
`if (task.trim() === "") return;` guard inside `TaskForm`'s `submit()`
function. `.not.toHaveBeenCalled()` proves the mock was never invoked.

```js
it("clears the input when RESET is clicked", () => { ... });
```
Types something, clicks the "RESET" button instead of "ADD TASK", and checks
the input goes back to empty — testing the separate `reset()` handler.

---

## `App.test.jsx` — integration test

Unlike the other files, this one renders the **whole app**, not a single
component in isolation — so it's testing that `TaskForm`, `App`'s `addTask`
state logic, and `TaskList`/`TaskItem` all work together correctly.

```js
render(<App />);

fireEvent.change(screen.getByPlaceholderText("Enter A Task"), {
  target: { value: "Do Two Code Daily" },
});
fireEvent.click(screen.getByText("ADD TASK"));

expect(screen.getByText("Do Two Code Daily")).toBeInTheDocument();
```
No mock this time — there's nothing to mock, because we want to see the
real result: type a task, submit it, and check it actually shows up
rendered on the page. This is the true "click and see it happen" test the
homework asks for.

```js
it("clears every task when RESET ALL is clicked", () => {
  ... // add a task, confirm it's visible
  fireEvent.click(screen.getByText("RESET ALL"));
  expect(screen.queryByText("Do Two Code Daily")).not.toBeInTheDocument();
});
```
Adds a task, confirms it's on screen, then clicks "RESET ALL" (App's own
button, separate from the form's "RESET") and checks the task is gone —
proving `resetAll()`'s `setTasks([])` actually clears the visible list.

---

## Summary of matchers used

| Matcher | Meaning |
|---|---|
| `toBeInTheDocument()` | element is present in the rendered output |
| `not.toBeInTheDocument()` | element is absent |
| `toHaveBeenCalledWith(x)` | mock function was called with argument `x` |
| `not.toHaveBeenCalled()` | mock function was never called |

## Query methods used

| Query | Behavior |
|---|---|
| `getByText` | finds an element by visible text; throws if not found |
| `queryByText` | same, but returns `null` instead of throwing — used for "should NOT exist" checks |
| `getByPlaceholderText` | finds an `<input>` by its `placeholder` attribute |

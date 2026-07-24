
# Prompt

"Here's my addTask function day 9 . Suggest edge cases I might be missing — empty input, duplicates, very long strings, wrong types."

# 1
Empty/whitespace input — TaskForm.jsx:6 already blocks this before calling onAddTask, but that's the only guard. If addTask is ever called from elsewhere (another form, a test, a future "import tasks" feature), an empty task slips through. Trim and re-check inside addTask itself so the component doesn't rely on the caller behaving.

# 2

Duplicate tasks — nothing stops adding "Buy milk" twice. Decide if that's intentional; if not, compare task.trim().toLowerCase() against existing tasks entries before adding.
# 3
Very long strings — no max length, so a pasted paragraph becomes a "task." Consider a length cap (e.g. 200 chars) with truncation or rejection.

# 4
Wrong types — addTask assumes task is a string. If task were undefined, a number, or an object (possible if onAddTask is wired to a different event handler later), task.trim() doesn't even exist here — that call is only in TaskForm, not addTask — so addTask would happily store a non-string into text and rendering would break downstream. Guard with typeof task !== "string".

# 5
Date.now() id collisions — if addTask is ever called twice in the same synchronous tick (e.g. bulk-add, double-click before re-render), two tasks can get the same millisecond timestamp as id, breaking React's key uniqueness and any id-based lookups. Prefer crypto.randomUUID() or an incrementing counter.

# 6
 
Stale state on rapid calls — setTasks([...tasks, newTask]) reads tasks from closure. If addTask fires multiple times before a re-render (unlikely from a single form, but relevant if you later add "add multiple" or keyboard-repeat), you'd lose entries. Use the functional updater: setTasks(prev => [...prev, newTask]).
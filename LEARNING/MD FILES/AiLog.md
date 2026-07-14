# Day 2
# Ai Prompt

    Here is my portfolio HTML file. File Name: portfolio.html
Don't rewrite it. Just list any semantic HTML or accessibility issues you see missing alt text, missing labels, skipped deading levels, non-semantic divs where a semantic tag would fir better.
Tell me step by step What is the mistake, and what should i have to change.

1. Form labels are not linked to their inputs — critical accessibility bug
portfolio.html:71,74,77

# Mistakes

1. <input type="text" id:name placeholder="Enter Your Name">
You wrote id:name instead of id="name". That's not valid HTML — the browser doesn't register it as an id at all, so <label for="name"> has nothing to point to. Screen readers won't announce which field is which, and clicking the label won't focus the input.

# Fixed: use id="name", id="email", id="message".


2. Label for values don't match id casing
portfolio.html:73,76
<label for="Email"> / <label for="Message"> — but your input ids (once fixed) would be lowercase (email, message). for/id matching is case-sensitive in HTML, so Email ≠ email.

# Fixed: make label for and input id match exactly, e.g. both lowercase (for="email" / id="email").

3. Skipped/missing heading level before Projects
portfolio.html:29-30
The <section id="Project"> jumps straight into <h3>Project 1:</h3> with no <h2> for the section itself — same pattern repeats for every project article. Screen reader users navigating by heading level will see the outline go h1 → h2 (About Me) → h3 (Project 1) with no heading announcing "Projects" as a section.

# Fixed: add an <h2>Projects</h2> right after <section id="Project"> opens.

4. Nav links are broken (not real anchors)
portfolio.html:13-15
<a href="Home">Home</a>
<a href="About">About</a>
<a href="Project">Project</a>
These hrefs are missing the #, so the browser tries to load pages literally named Home, About, Project instead of jumping to your id="About" / id="Project" sections. This breaks keyboard/skip navigation for everyone, not just assistive tech users.

# Fixed: href="#About", href="#Project" (and give the header/intro area an id if you want a working "Home" link, e.g. id="Home" on the header).

5. Mailto link isn't a mailto link
portfolio.html:68
<a href="karthidhanam341@gmail.com">Gmail</a>
Without mailto:, this is treated as a relative link to a page called that string — clicking it won't open an email client.

# Fixed: href="mailto:karthidhanam341@gmail.com".

6. Email input has the wrong type
portfolio.html:74
type="text" on the email field means no email-specific keyboard on mobile and no native format validation. Semantically it should describe what kind of data it holds.

# Fixed: type="email" for the email input (optionally type="tel" if you ever add a phone field).

7. No image alt issues currently — but worth flagging for later
There are no <img> tags in this file right now, so nothing to fix today. Just remember: any image you add later needs a descriptive alt (or alt="" if purely decorative), since your project sections read like they'll eventually include screenshots/mockups from Figma.

Minor / optional:
<footer><h2>Contect Me</h2> — typo ("Contact"), not accessibility-breaking but worth fixing.
Consider a "skip to content" link before the nav for keyboard users, since the page has a repeated nav block before the main content.

# Fixed All

That's clean now — empty anchor removed, nav all working with proper # anchors.

All the issues from the original review are resolved:

Form labels correctly linked via matching id/for (lowercase, = not :)
h2 added before the Projects section (no skipped heading levels)
Nav links (#Home, #About, #Project) all point to real ids
Mailto link fixed
Email input uses type="email"
Stray empty anchor removed
Nothing left to flag — the file is in good shape.

# Day 9  -  10th July 2026
# Ai Prompt

    if i add task with the empty searchbar, the task is adding with empty box, have to fix that bug - (if i press add task or enter with the empty searchbar it should not add), guide me to fix that

# What AI Gave

AI checked TaskForm.jsx (the file open in the editor) and traced the whole flow:
1. TaskForm.jsx's submit() function already had a guard:
   if(task.trim()==="") { return; }
   This runs before onAddTask(task) is called and before setTask("") clears the input, so it should block both the "ADD TASK" button and pressing Enter (since both trigger the form's onSubmit).


# Fixed

Confirmed TaskForm.jsx has the fix in place (task.trim()==="" check on submit) — restarted the dev server and hard-refreshed the browser, and the empty task no longer gets added.
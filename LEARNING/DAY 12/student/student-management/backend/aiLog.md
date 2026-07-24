# AI Edge-Case Log — Day 16

Route reviewed: `POST /students` in [app.js](app.js)

Prompt used: "Here's my POST /students route [pasted code]. Suggest edge
cases I might be missing — empty input, duplicates, very long strings,
wrong types, and anything security-related."

## Suggestions and decisions

1. **Missing required field (name/age/email/course)** — Discarded as a
   separate test. Already covered by the existing "returns 400 when save
   fails validation" test; Mongoose's own required-field validation is
   exercised the same way regardless of which field is missing.

2. **Negative age (e.g. `age: -5`)** — Discarded for now. The schema has
   no `min` validator on `age`, so this would currently be accepted. It's
   a real gap, but fixing it is a schema change, not a test-writing task —
   noted here so it isn't forgotten, not silently swept into the suite.

3. **Duplicate email** — Discarded as a separate test. Functionally
   identical to the generic "save() rejects" unhappy-path test already
   written; Mongoose surfaces the unique-index violation as a rejected
   promise the same way any other validation error would.

4. **Wrong type for `age` (e.g. `"twenty"` as a string)** — Discarded.
   Mongoose's CastError on save would hit the same `catch` block and
   return 400 — already covered by the generic validation-failure test.

5. **Extremely long name (10,000+ characters)** — Discarded. No length
   cap exists in the schema, so this isn't a bug source right now, and
   Express/Mongo have their own upstream limits that aren't this route's
   concern.

6. **A teacher spoofing another teacher's `teacherId` in the request
   body** — **Kept.** This is the one suggestion that surfaced a real,
   non-obvious behavior worth locking in: the route destructures
   `{ name, age, email, course }` from `req.body` and always sets
   `teacherId` from `req.teacher.teacherId` (the JWT), so a spoofed
   `teacherId` in the body is silently ignored. That's correct behavior,
   but it was untested — added as
   `"ignores a teacherId sent in the body and uses the authenticated
   teacher's id instead"` in [students.test.js](students.test.js).

## Why the split

Most of the AI's suggestions collapsed into the same code path (the
`catch` block returning 400), so writing a test per suggestion would
have just been duplicate coverage of one branch. The one suggestion kept
was the only one that exercised different *logic* (which value wins:
body vs. token), which is what actually makes it worth a dedicated test.

# Bug Log — WeatherCard.jsx

## Review method
Walked through `WeatherCard.jsx` line by line, ran ESLint on it, and rendered it
with `react-dom/server` to check for real React console warnings (specifically
tested whether the 8 sibling `<WeatherCard />` elements in `App.jsx` trigger the
classic "missing key prop" warning).

## Checks performed
- Prop names used inside `WeatherCard.jsx` (`city`, `temp`, `windSpeed`,
  `windDirection`, `time`) match exactly what `App.jsx` passes in — no mismatch.
- "Missing key" warning: confirmed (via a `react-dom/server` test) that this
  warning only fires for elements built from an array / `.map()`. The
  `WeatherCard` elements in `App.jsx` are written as literal JSX siblings, so
  no warning actually occurs.
- No double-unit issue: `temp` is a plain number with `°C` appended once;
  `windSpeed` already includes its own unit string and isn't concatenated again.
- File encoding checked at the byte level — the `°`, 🌡, 💨, 🧭, 🕒 characters
  are valid UTF-8, no corruption.
- `npx eslint src/WeatherCard.jsx` — 0 errors.

## Result
**No functional bug found in `WeatherCard.jsx`.** It is a simple presentational
component (props in, JSX out, no internal state/logic), and it renders
correctly for all data currently passed to it. No code was changed.

# AI Log - 

# Prompt 
I Create a component weatherCard for my project.if it any bug guid me to change. Explain the code line by line in simple English, including what each line does and why it is needed.

## WeatherCard.jsx

AI to check the first version of the `WeatherCard` component (a props-based card that displays city, temperature, wind speed, wind direction, and time). I reviewed the code line by line, understood what each line does and why it's needed, before keeping it in the project.

## Result
**No functional bug found in `WeatherCard.jsx`.** It is a simple presentational
component (props in, JSX out, no internal state/logic), and it renders
correctly for all data currently passed to it. No code was changed.

### Line-by-line explanation of the WeatherCard

```jsx
function WeatherCard(props) {
```
Defines a component called `WeatherCard`. In React, a component is just a JS function that returns UI. `props` is a single object holding everything the parent passes in — here `city`, `temp`, `windSpeed`, `windDirection`, `time`.

```jsx
  return (
```
Starts the JSX block — the HTML-like markup React turns into real DOM elements.

```jsx
    <div className="card">
```
A wrapper `<div>` with CSS class `"card"`. `className` is used instead of `class` because `class` is a reserved JS keyword. This class is what `App.css` styles into the white, rounded, shadowed box.

```jsx
      <h2>{props.city}</h2>
```
Shows the city name as a heading. The `{ }` curly braces let JSX insert a JavaScript value (`props.city`) into the markup.

```jsx
      <p><strong>🌡 Temperature:</strong> {props.temp} °C</p>
```
A paragraph with a bold label plus emoji, followed by the temperature value from props and a hard-coded `°C` unit.

```jsx
      <p><strong>💨 Wind Speed:</strong> {props.windSpeed}</p>
      <p><strong>🧭 Direction:</strong> {props.windDirection}</p>
      <p><strong>🕒 Time:</strong> {props.time}</p>
```
Same pattern repeated for wind speed, wind direction, and time — each is a label plus the matching prop value.

```jsx
    </div>
  );
}
```
Closes the `div`, closes the `return(...)`, and closes the function body.

```jsx
export default WeatherCard;
```
Makes the component available to other files, which is what lets `App.jsx` do `import WeatherCard from "./WeatherCard"` and reuse it once per city with different props.

**Why it's built this way:** it's a presentational component — props in, JSX out, no internal state or logic. That keeps it simple and reusable: `App.jsx` owns the data and just feeds different props to the same component each time.


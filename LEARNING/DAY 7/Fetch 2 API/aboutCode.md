# Fetch 2 API — City Weather App — Line by Line Explanation

This mini-project looks up a city's coordinates (geocoding) and then fetches
the current weather for those coordinates, using two separate public APIs
chained together with `async/await`.

Files involved:
- `index.html` — page structure (input box, button, result area)
- `apicity.js` — converts a city name into latitude/longitude (Nominatim API)
- `apiweather.js` — converts latitude/longitude into current weather (Open-Meteo API)
- `script.js` — glues the two together and updates the page

---

## 1. `index.html`

```
1  <!DOCTYPE html>
2  <html lang="en">
3  <head>
4      <meta charset="UTF-8">
5      <meta name="viewport" content="width=device-width, initial-scale=1.0">
6      <title>City Weather</title>
7      <link rel="stylesheet" href="style.css">
8  </head>
9  <body>
10     <div class="container">
11         <h1>❄️ City Weather</h1>
12         <input
13             type="text"
14             id="cityInput"
15             placeholder="Enter city name"
16         >
17         <button id="searchBtn">Get Weather</button>
18         <div id="result"></div>
19     </div>
20     <script type="module" src="script.js"></script>
21 </body>
22 </html>
```

- **Line 1**: Declares this is an HTML5 document.
- **Line 2**: Root `<html>` element, `lang="en"` tells browsers/screen readers the page is in English.
- **Lines 3–8 (`<head>`)**: Metadata that doesn't render on the page itself.
  - **Line 4**: Sets character encoding to UTF-8 (so emojis like ❄️ display correctly).
  - **Line 5**: Makes the page responsive on mobile devices (width matches device width, no auto zoom).
  - **Line 6**: Sets the browser tab title to "City Weather".
  - **Line 7**: Links the external stylesheet `style.css`.
- **Line 9 (`<body>`)**: Everything visible on the page starts here.
- **Line 10**: A `<div>` wrapper with class `container` used by CSS to center/style the card.
- **Line 11**: Page heading with a snowflake emoji.
- **Lines 12–16**: A text `<input>` box.
  - `id="cityInput"` — this is how `script.js` grabs this element (`#cityInput`).
  - `placeholder="Enter city name"` — grey hint text shown when empty.
- **Line 17**: A button with `id="searchBtn"`. `script.js` attaches a click handler to it.
- **Line 18**: An empty `<div id="result">` — this is where the weather results (or error messages) get injected later.
- **Line 20**: Loads `script.js` as an **ES module** (`type="module"`). This is required because `script.js` uses `import`/`export` syntax to pull in `apicity.js` and `apiweather.js`. It also defers execution until the HTML is parsed.
- **Lines 21–22**: Close `<body>` and `<html>`.

---

## 2. `apicity.js` — turns a city name into coordinates

```js
1  export async function location(cityName){
2      const url = `https://nominatim.openstreetmap.org/search?q=${cityName}&format=json&limit=1`;
3      const response=await fetch(url);
4      if(!response.ok){
5          throw new Error('Unable to fetch data');
6      }
7      const data = await response.json();
8      if (data.length===0){
9          throw new Error("Not Found The City")
10     }
11     return{
12         lat:data[0].lat, lon:data[0].lon, name:data[0].display_name
13     };
14 }
```

- **Line 1**: Defines and exports an `async` function named `location` that takes a `cityName` string. `export` makes it importable from other files (`script.js` does `import { location } from "./apicity.js"`). `async` means it always returns a Promise and lets us use `await` inside it.
- **Line 2**: Builds the request URL for the **Nominatim** (OpenStreetMap) geocoding API using a template literal.
  - `q=${cityName}` — the search query (the city typed by the user).
  - `format=json` — asks the API to respond in JSON.
  - `limit=1` — only return the single best/top match.
- **Line 3**: `fetch(url)` sends an HTTP GET request; `await` pauses this function until the server responds, storing the response in `response`.
- **Lines 4–6**: Error handling for HTTP-level failures.
  - `response.ok` is `true` only for status codes 200–299.
  - If not ok (e.g., 404, 500, network-level failure surfaced as bad status), it `throw`s an `Error`, which stops execution here and is caught by whoever called this function (in `script.js`'s `try/catch`).
- **Line 7**: Parses the response body as JSON. This is also asynchronous, hence `await`. `data` will be an **array** of matching places (because of `limit=1`, at most one item).
- **Lines 8–10**: Error handling for "no results" — the request succeeded (status 200) but the array is empty, meaning the city wasn't found. Throws a custom error with a user-friendly message.
- **Lines 11–13**: Builds and returns a plain object with just the fields the rest of the app needs:
  - `lat: data[0].lat` — latitude of the first (best) result.
  - `lon: data[0].lon` — longitude of the first result.
  - `name: data[0].display_name` — the full formatted place name from the API (not currently used in `script.js`, but available).
- **Line 14**: Closes the function.

---

## 3. `apiweather.js` — turns coordinates into current weather

```js
1  export async function weather(latitude, longitude){
2      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
3      const response = await fetch(url);
4      if(!response.ok){
5          throw new Error("Unable to fetch...");
6      }
7      const data=await response.json();
8      return data.current_weather;
9  }
```

- **Line 1**: Exports an `async` function `weather` that accepts `latitude` and `longitude`.
- **Line 2**: Builds the request URL for the **Open-Meteo** forecast API.
  - `latitude=` / `longitude=` — the coordinates passed in.
  - `current_weather=true` — tells the API to include a `current_weather` object in the response (temperature, wind, etc. right now), instead of only multi-day forecasts.
- **Line 3**: Sends the GET request and waits for the response.
- **Lines 4–6**: Same pattern as before — if the HTTP status isn't OK, throw an error so the caller's `catch` block can show a message.
- **Line 7**: Parses the JSON body into `data`.
- **Line 8**: Returns just the `current_weather` sub-object from the response (contains fields like `temperature`, `windspeed`, `winddirection`, `weathercode`, `time`).
- **Line 9**: Closes the function.

---

## 4. `script.js` — the main controller

```js
1  import { location } from "./apicity.js";
2  import { weather } from "./apiweather.js";
3  const cityInput = document.querySelector("#cityInput");
4  const searchBtn = document.querySelector("#searchBtn");
5  const result = document.querySelector("#result");
6  searchBtn.addEventListener("click", loadWeather);
7  async function loadWeather(){
8      const city = cityInput.value.trim();
9      if(city ===""){
10         result.innerHTML="<p class='error'>Please enter a city Name.</p>";
11         return;
12     }
13     // result.innerHTML="<p class='loading'>Loading...</p>";
14     try{
15         const locationData = await location(city);
16         const weatherData = await weather(locationData.lat,locationData.lon);
17         result.innerHTML=`
18             <h2>${city}</h2>
19             <p><strong>Latitude 🌐 :</strong> ${locationData.lat}</p>
20             <p><strong>Longitude 🌐 :</strong> ${locationData.lon}</p>
21             <p><strong>Temperature 🌡️ :</strong> ${weatherData.temperature} °C</p>
22             <p><strong>Wind Speed 💨 :</strong> ${weatherData.windspeed} km/h</p>
23             <p><strong>Wind Direction ↕ ↔ :</strong> ${weatherData.winddirection}°</p>
24             <p><strong>Weather Code:</strong> ${weatherData.weathercode}</p>
25             <p><strong>Time ⏱ :</strong> ${weatherData.time}</p>
26             <p><strong>Thank You</strong></p>
27
28         `;
29     }
30     catch(error){
31         result.innerHTML=`<p class="error">${error.message}</p>`;
32     }
33 }
```

- **Line 1**: Imports the `location` function from `apicity.js` (named import — the name must match the `export`).
- **Line 2**: Imports the `weather` function from `apiweather.js`.
- **Line 3**: Selects the text input (`#cityInput`) from the DOM and stores a reference to it.
- **Line 4**: Selects the button (`#searchBtn`) from the DOM.
- **Line 5**: Selects the result container (`#result`) where output/errors will be shown.
- **Line 6**: Registers a **click event listener** on the button — whenever it's clicked, the `loadWeather` function runs. Note: the function reference is passed (`loadWeather`), not called (`loadWeather()`), so it only runs on click, not immediately.
- **Line 7**: Declares `loadWeather` as an `async` function so it can `await` the two API calls.
- **Line 8**: Reads the current text from the input box and `.trim()`s leading/trailing whitespace, storing it in `city`.
- **Lines 9–12**: Validation — if the user submitted an empty (or whitespace-only) string, show an error message in `#result` and `return` early, stopping the function before any network request is made.
- **Line 13**: A commented-out line that would show a "Loading..." message while waiting — currently disabled.
- **Line 14**: Starts a `try` block to catch any errors thrown by the two API calls (network failures, city not found, bad HTTP status, etc.).
- **Line 15**: Calls `location(city)` (from `apicity.js`) and `await`s the result — pauses until geocoding completes. Result is stored in `locationData` (`{ lat, lon, name }`).
- **Line 16**: Calls `weather(locationData.lat, locationData.lon)` (from `apiweather.js`) using the coordinates just obtained, and `await`s the current weather data.
- **Lines 17–28**: Builds an HTML string (template literal) with the results and injects it into `#result` via `innerHTML`, displaying:
  - The city name (line 18).
  - Latitude/longitude (lines 19–20).
  - Temperature, wind speed, wind direction, weather code, and time (lines 21–25), all pulled from `weatherData`.
  - A closing "Thank You" message (line 26).
- **Line 29**: Closes the `try` block.
- **Lines 30–32**: `catch(error)` — if **either** `location()` or `weather()` throws (e.g., no internet, invalid city, API failure), execution jumps here instead of crashing, and the error's `.message` is displayed inside `#result` styled as an error.
- **Line 33**: Closes the `loadWeather` function.

---

## How it all flows together

1. User types a city name and clicks **Get Weather**.
2. `loadWeather()` runs → validates input.
3. `location(city)` hits the Nominatim API to get `{ lat, lon, name }`.
4. `weather(lat, lon)` hits the Open-Meteo API using those coordinates to get current weather.
5. Results are rendered into the page, or if anything fails at any step, the `catch` block shows a friendly error message instead of breaking the page.

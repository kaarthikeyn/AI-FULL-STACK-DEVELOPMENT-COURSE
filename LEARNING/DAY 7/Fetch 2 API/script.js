import { location } from "./apicity.js";
import { weather } from "./apiweather.js";
const cityInput = document.querySelector("#cityInput");  // get a textbox
const searchBtn = document.querySelector("#searchBtn");  //get a button
const result = document.querySelector("#result");        //result
searchBtn.addEventListener("click", loadWeather);       //when the button is clicked loadweather() will run
async function loadWeather(){
    const city = cityInput.value.trim();        //remove the extra space
    if(city ===""){               
        result.innerHTML="<p class='error'>Please enter a city Name.</p>";
        return;
    }
    // result.innerHTML="<p class='loading'>Loading...</p>";
    try{
        const locationData = await location(city);          //calls location("chennai")
        const weatherData = await weather(locationData.lat,locationData.lon);  //calls weather latitude and longitudu
        result.innerHTML=`
            <h2>${city}</h2>
            <p><strong>Latitude 🌐 :</strong> ${locationData.lat}</p>
            <p><strong>Longitude 🌐 :</strong> ${locationData.lon}</p>
            <p><strong>Temperature 🌡️ :</strong> ${weatherData.temperature} °C</p>
            <p><strong>Wind Speed 💨 :</strong> ${weatherData.windspeed} km/h</p>
            <p><strong>Wind Direction ↕ ↔ :</strong> ${weatherData.winddirection}°</p>
            <p><strong>Weather Code:</strong> ${weatherData.weathercode}</p>
            <p><strong>Time ⏱ :</strong> ${weatherData.time}</p>
            <p><strong>Thank You</strong></p>

        `;
    }
    catch(error){       //No internet, wrong city means this eill execute
        result.innerHTML=`<p class="error">${error.message}</p>`;
    }
}
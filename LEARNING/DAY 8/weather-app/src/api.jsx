export async function getWeather(city){
const urlCity = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json`);
const data = await urlCity.json();
if(data.length===0){
    throw new Error("City Not Found");
}
const { lat , lon} = data[0];
const urlWeather =await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m`);
const weatherData = await urlWeather.json();
  return weatherData.current;
}
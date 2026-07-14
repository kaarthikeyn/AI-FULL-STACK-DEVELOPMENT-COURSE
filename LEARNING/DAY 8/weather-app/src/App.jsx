import { useEffect, useState } from "react";
import SearchBar from "./SearchBar.jsx";
import WeatherCard from "./WeatherCard.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";
import { getWeather } from "./api.jsx";
import "./App.css"
function App(){
  const [city,setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const[error,setError]=useState(null)
  useEffect(() => {
    async function loadWeather(){
      if(!city) return;
        setLoading(true);
        setError(null);
      try{
        const data = await getWeather(city);
        console.log(data)
        setWeather(data);
      }catch (error) {
          setWeather(null);
          setError(error.message);
        }
        setLoading(false);
      }
      loadWeather();
    }, [city]);

return(
  <div className="Card">
    <header>
        <h1> ❄️ Weather Report</h1>
    </header>
    <main className="weathergrid">
      <SearchBar onSearch={setCity} />
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : weather ? (
        <WeatherCard weather={weather} />
      ) : null}
    </main>
  </div>
);
}

export default App; 
function WeatherCard({weather}) {
  return (
    <div className="card">
      <h2>Weather Report</h2>
      <p>
        <strong>🌡 Temperature:</strong> {weather.temperature_2m} °C
      </p>
      <p>
        <strong>💨 Wind Speed:</strong> {weather.wind_speed_10m}
      </p>
      <p>
        <strong>🧭 Direction:</strong> {weather.wind_direction_10m}
      </p>
      <p>
        <strong>🕒 Time:</strong> {weather.time}
      </p>
    </div>
  );
}

export default WeatherCard;

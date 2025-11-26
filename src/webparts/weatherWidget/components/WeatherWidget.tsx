import * as React from 'react';
import axios from 'axios';
import styles from './WeatherWidget.module.scss';
import { IWeatherWidgetProps } from './IWeatherWidgetProps';

const WeatherWidget: React.FC<IWeatherWidgetProps> = () => {

  const [weather, setWeather] = React.useState<any>(null);
  const [city, setCity] = React.useState("Chennai");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const API_KEY = "60ca98fa2f597ba2c7817321277c9d3f";

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      setWeather(response.data);
    } catch (err) {
      setWeather(null);
      setError("City not found or API error");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className={styles.widget}>
      <h2>Weather Widget</h2>

      <div className={styles.inputRow}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />

        <button onClick={getWeather}>
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {weather && (
   <ul className={styles.weatherList}>
    <li><strong>City:</strong> {weather.name}</li>
    <li><strong>Temperature:</strong> {weather.main.temp} °C</li>
    <li><strong>Humidity:</strong> {weather.main.humidity}%</li>
    <li><strong>Condition:</strong> {weather.weather[0].description}</li>
  </ul>
)}

    </div>
  );
};

export default WeatherWidget;

import { useState } from "react";
import styles from "./Weather.module.css";

const weatherData = {
  London: { temp: 15, description: "Cloudy", icon: "☁" },
  Paris: { temp: 18, description: "Sunny", icon: "☀" },
  Tokyo: { temp: 22, description: "Rainy", icon: "🌧" },
  Toronto: { temp: 10, description: "Snowy", icon: "❄" }
};

function debouncer(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function WeatherApp() {
  const [city, setCity] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const searchCity = (value) => {
    if (!value) {
      setResult(null);
      setError("");
      return;
    }
    const found = weatherData[value];
    if (found) {
      setResult(found);
      setError("");
    } else {
      setResult(null);
      setError("Город не найден");
    }
  };

  const debouncedSearch = debouncer(searchCity, 500);

  const handleChange = (e) => {
    setCity(e.target.value);
    debouncedSearch(e.target.value);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Приложение Погода</h2>
      <input
        type="text"
        value={city}
        onChange={handleChange}
        placeholder="Введите город..."
        className={styles.input}
      />
      {result && (
        <div className={styles.card}>
          <div className={styles.icon}>{result.icon}</div>
          <p className={styles.temp}>{result.temp}°C</p>
          <p className={styles.desc}>{result.description}</p>
        </div>
      )}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default WeatherApp;
import { useState, useEffect } from "react";
import { Sun, Moon, MapPin, Clock } from "lucide-react";

import Search from "./components/Search";
import Weather from "./components/Weather";
import styles from "./App.module.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Dark / Light mode
  const [theme, setTheme] = useState(
    () => localStorage.getItem("weatherTheme") || "dark",
  );

  const [unit, setUnit] = useState(
    () => localStorage.getItem("weatherUnit") || "C",
  );

  useEffect(() => {
    localStorage.setItem("weatherUnit", unit);
  }, [unit]);

  // Recent search history
  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("weatherHistory") || "[]"),
  );

  useEffect(() => {
    localStorage.setItem("weatherTheme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("weatherHistory", JSON.stringify(history));
  }, [history]);

  // Save recent city
  const saveHistory = (cityName) => {
    setHistory((old) =>
      [
        cityName,
        ...old.filter((item) => item.toLowerCase() !== cityName.toLowerCase()),
      ].slice(0, 5),
    );
  };

  // Fetch weather using coordinates
  const loadWeather = async (latitude, longitude, name, country) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=5`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to fetch weather");
      }

      const data = await response.json();

      setWeather({
        city: name,
        country: country,
        latitude,
        longitude,
        current: data.current,
        daily: data.daily,
        hourly: data.hourly,
      });

      if (name !== "My Location") {
        saveHistory(name);
      }
    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // Search city
  const getWeather = async (e, searchCity = city) => {
    e.preventDefault();

    if (!searchCity.trim()) return;

    setCity(searchCity);
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchCity)}&count=1`,
      );

      if (!response.ok) {
        throw new Error("Unable to search city");
      }

      const data = await response.json();

      if (!data.results?.length) {
        throw new Error("City not found!");
      }

      const place = data.results[0];

      await loadWeather(
        place.latitude,
        place.longitude,
        place.name,
        place.country,
      );
    } catch (err) {
      setError(err.message || "Something went wrong!");
      setLoading(false);
    }
  };

  // Current location
  const handleLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        await loadWeather(latitude, longitude, "My Location", "");
      },
      (err) => {
        setLoading(false);
        setError(
          err.code === 1
            ? "Location permission denied. Please allow location access."
            : "Unable to get your location.",
        );
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  };

  return (
    <div className={`${styles.app} ${theme === "light" ? styles.light : ""}`}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.brandTitle}>
            मौसम <span>☀</span>
          </h1>
          <p>Your daily weather companion</p>
        </div>

        <button
          className={styles.themeButton}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun /> : <Moon />}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <button
          className={styles.unitButton}
          onClick={() => setUnit(unit === "C" ? "F" : "C")}
          aria-label="Change temperature unit"
        >
          °{unit === "C" ? "C → °F" : "F → °C"}
        </button>
      </header>

      <Search
        city={city}
        setCity={setCity}
        getWeather={getWeather}
        loading={loading}
        onLocate={handleLocation}
      />

      {/* Recent searches */}
      {history.length > 0 && (
        <div className={styles.history}>
          <p>
            <Clock size={16} /> Recent Searches
          </p>

          <div className={styles.historyList}>
            {history.map((item) => (
              <button
                key={item}
                onClick={(e) => getWeather(e, item)}
                disabled={loading}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className={styles.loader}>
          <div className={styles.spinner}></div>
          <p>Getting weather information...</p>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}

      {weather && <Weather data={weather} theme={theme} unit={unit} />}
      
      {!weather && !loading && !error && (
        <div className={styles.welcome}>
          <MapPin size={45} />
          <h2>Discover the weather</h2>
          <p>Search for a city or use your current location.</p>
        </div>
      )}
    </div>
  );
}

export default App;

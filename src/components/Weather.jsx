import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer,
  Sunrise,
  Sunset,
} from "lucide-react";

import styles from "./Weather.module.css";
import HourlyForecast from "./HourlyForecast";
import TemperatureChart from "./TemperatureCharts";
import WeatherEffects from "./WeatherEffects";
import WeatherMap from "./WeatherMap";

// Weather condition information
function getWeatherInfo(code) {
  if (code === 0) {
    return { text: "Clear Sky", Icon: Sun, type: "sunny" };
  }

  if (code <= 2) {
    return { text: "Partly Cloudy", Icon: CloudSun, type: "cloudy" };
  }

  if (code === 3) {
    return { text: "Cloudy", Icon: Cloud, type: "cloudy" };
  }

  if ([45, 48].includes(code)) {
    return { text: "Foggy", Icon: CloudFog, type: "fog" };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { text: "Drizzle", Icon: CloudDrizzle, type: "rainy" };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { text: "Rainy", Icon: CloudRain, type: "rainy" };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { text: "Snowy", Icon: CloudSnow, type: "snowy" };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      text: "Thunderstorm",
      Icon: CloudLightning,
      type: "storm",
    };
  }

  return { text: "Unknown", Icon: Cloud, type: "cloudy" };
}

// Convert Celsius to Fahrenheit
function convertTemp(temp, unit) {
  if (temp == null) return "--";

  if (unit === "F") {
    return Math.round((temp * 9) / 5 + 32);
  }

  return Math.round(temp);
}

function Weather({ data, theme, unit = "C" }) {
  const current = data.current;
  const daily = data.daily;

  const info = getWeatherInfo(current.weather_code);
  const CurrentIcon = info.Icon;

  // Format date
  const today = (time) => {
    return new Date(time + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "long",
    });
  };

  // Format sunrise and sunset
  const formatTime = (time) => {
    if (!time) return "--:--";

    return new Date(time).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={`${styles.dashboard} ${styles[info.type]} ${
        theme === "light" ? styles.light : ""
      }`}
    >
      {/* Animated background effects */}
      <WeatherEffects type={info.type} theme={theme} />

      <div className={styles.glow}></div>
      <div className={styles.glowTwo}></div>

      {/* Current Weather */}
      <section className={styles.hero}>
        <div className={styles.heroTop}>
          <div>
            <p className={styles.label}>CURRENT WEATHER</p>

            <h2>
              {data.city}
              {data.country ? `, ${data.country}` : ""}
            </h2>

            <p>{today(daily.time[0])}</p>
          </div>

          <span className={styles.live}>
            <span></span> LIVE WEATHER
          </span>
        </div>

        <div className={styles.mainWeather}>
          <div className={styles.iconCircle}>
            <CurrentIcon className={styles.weatherIcon} size={105} />
          </div>

          <div>
            <h1>
              {convertTemp(current.temperature_2m, unit)}°{unit}
            </h1>

            <h3>{info.text}</h3>

            <p>
              Feels like {convertTemp(current.apparent_temperature, unit)}°
              {unit}
            </p>
          </div>
        </div>

        {/* Today's High and Low */}
        <div className={styles.highLow}>
          <span>
            <Sun size={18} />
            High: {convertTemp(daily.temperature_2m_max[0], unit)}°{unit}
          </span>

          <span>
            <Cloud size={18} />
            Low: {convertTemp(daily.temperature_2m_min[0], unit)}°{unit}
          </span>
        </div>
      </section>

      {/* Weather Details */}
      <section className={styles.detailsGrid}>
        <div className={styles.detailCard}>
          <Droplets />
          <p>Humidity</p>
          <h3>{current.relative_humidity_2m}%</h3>
        </div>

        <div className={styles.detailCard}>
          <Wind />
          <p>Wind Speed</p>
          <h3>{current.wind_speed_10m} km/h</h3>
        </div>

        <div className={styles.detailCard}>
          <Thermometer />
          <p>Feels Like</p>
          <h3>
            {convertTemp(current.apparent_temperature, unit)}°{unit}
          </h3>
        </div>

        <div className={styles.detailCard}>
          <Droplets />
          <p>Rain Chance</p>
          <h3>{daily.precipitation_probability_max[0] ?? 0}%</h3>
        </div>

        <div className={styles.detailCard}>
          <Sunrise />
          <p>Sunrise</p>
          <h3>{formatTime(daily.sunrise?.[0])}</h3>
        </div>

        <div className={styles.detailCard}>
          <Sunset />
          <p>Sunset</p>
          <h3>{formatTime(daily.sunset?.[0])}</h3>
        </div>
      </section>

      {/* 24 Hour Forecast */}
      <HourlyForecast
        hourly={data.hourly}
        current={current}
        theme={theme}
        unit={unit}
      />

      {/* Temperature Chart */}
      <TemperatureChart
        hourly={data.hourly}
        current={current}
        theme={theme}
        unit={unit}
      />

      {/* Weather Location Map */}
      <WeatherMap
        latitude={data.latitude}
        longitude={data.longitude}
        city={data.city}
      />

      {/* 5 Day Forecast */}
      <section className={styles.forecastSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.label}>WEATHER OUTLOOK</p>
            <h2>5-Day Forecast</h2>
          </div>

          <span>Next 5 days</span>
        </div>

        <div className={styles.forecastGrid}>
          {daily.time.map((date, index) => {
            const forecastInfo = getWeatherInfo(daily.weather_code[index]);

            const ForecastIcon = forecastInfo.Icon;

            return (
              <div
                className={styles.forecastCard}
                key={date}
                style={{
                  animationDelay: `${index * 0.12}s`,
                }}
              >
                <h3>{index === 0 ? "Today" : today(date).slice(0, 3)}</h3>

                <ForecastIcon className={styles.forecastIcon} size={38} />

                <p>{forecastInfo.text}</p>

                <div className={styles.temperatures}>
                  <strong>
                    {convertTemp(daily.temperature_2m_max[index], unit)}°
                  </strong>

                  <span>
                    {convertTemp(daily.temperature_2m_min[index], unit)}°
                  </span>
                </div>

                <small>
                  <Droplets size={14} />
                  {daily.precipitation_probability_max[index] ?? 0}%
                </small>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Weather;

import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudDrizzle,
  CloudLightning,
  Droplets,
} from "lucide-react";

import styles from "./HourlyForecast.module.css";

function getIcon(code) {
  if (code === 0) return Sun;
  if (code <= 2) return CloudSun;
  if (code === 3) return Cloud;
  if ([45, 48].includes(code)) return CloudFog;
  if ([51, 53, 55, 56, 57].includes(code)) return CloudDrizzle;
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return CloudRain;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return CloudSnow;
  if ([95, 96, 99].includes(code)) return CloudLightning;

  return Cloud;
}

function HourlyForecast({ hourly, current, theme }) {
  // Find the current hour in the hourly API data
  const startIndex = hourly.time.findIndex((time) => time >= current.time);

  const start = startIndex === -1 ? 0 : startIndex;

  // Get next 24 hours
  const next24Hours = hourly.time.slice(start, start + 24);

  return (
    <section
      className={`${styles.section} ${theme === "light" ? styles.light : ""}`}
    >
      <div className={styles.heading}>
        <div>
          <p>HOURLY WEATHER</p>
          <h2>Next 24 Hours</h2>
        </div>
        <span>Hourly forecast</span>
      </div>

      <div className={styles.hourlyContainer}>
        {next24Hours.map((time, index) => {
          const i = start + index;
          const Icon = getIcon(hourly.weather_code[i]);

          const hour = new Date(time).toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
          });

          return (
            <div className={styles.hourCard} key={time}>
              <p>{index === 0 ? "Now" : hour}</p>

              <Icon size={30} />

              <h3>{Math.round(hourly.temperature_2m[i])}°</h3>

              <small>
                <Droplets size={13} />
                {hourly.precipitation_probability[i] ?? 0}%
              </small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;

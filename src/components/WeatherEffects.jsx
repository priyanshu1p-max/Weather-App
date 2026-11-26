import styles from "./WeatherEffects.module.css";

const rainDrops = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${((i * 17) % 20) / 10}s`,
  duration: `${0.6 + ((i * 13) % 10) / 10}s`,
}));

const snowFlakes = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 29) % 100}%`,
  delay: `${((i * 19) % 50) / 10}s`,
  duration: `${4 + ((i * 11) % 50) / 10}s`,
  size: `${10 + ((i * 7) % 12)}px`,
}));

function WeatherEffects({ type, theme }) {
  return (
    <div
      className={`${styles.effects} weatherEffects ${theme === "light" ? styles.light : ""}`}
      aria-hidden="true"
    >
      {(type === "rainy" || type === "storm") && (
        <div className={styles.rainLayer}>
          {rainDrops.map((drop, i) => (
            <span
              key={i}
              className={styles.raindrop}
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}
        </div>
      )}

      {type === "snowy" && (
        <div className={styles.snowLayer}>
          {snowFlakes.map((flake, i) => (
            <span
              key={i}
              className={styles.snowflake}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
                fontSize: flake.size,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      )}

      {(type === "cloudy" || type === "fog") && (
        <>
          <div className={styles.cloudOne}>☁</div>
          <div className={styles.cloudTwo}>☁</div>
          <div className={styles.cloudThree}>☁</div>
        </>
      )}

      {type === "sunny" && (
        <>
          <div className={styles.sunGlow} />
          <div className={styles.sunRays} />
        </>
      )}

      {type === "storm" && (
        <div className={styles.stormLayer}>
          <span className={styles.lightningOne}>ϟ</span>
          <span className={styles.lightningTwo}>ϟ</span>
        </div>
      )}
    </div>
  );
}

export default WeatherEffects;

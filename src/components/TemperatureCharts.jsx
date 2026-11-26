import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import styles from "./TemperatureCharts.module.css";

function TemperatureCharts({ hourly, current, theme }) {
  const startIndex = hourly.time.findIndex((time) => time >= current.time);

  const start = startIndex === -1 ? 0 : startIndex;

  const chartData = hourly.time.slice(start, start + 24).map((time, index) => {
    const i = start + index;

    const hour = new Date(time).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });

    return {
      time: hour,
      temperature: hourly.temperature_2m[i],
    };
  });

  return (
    <section
      className={`${styles.chartSection} ${theme === "light" ? styles.light : ""}`}
    >
      <div className={styles.heading}>
        <div>
          <p>TEMPERATURE ANALYSIS</p>
          <h2>Temperature Trend</h2>
        </div>

        <span>Next 24 hours</span>
      </div>

      <div className={styles.chartCard}>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme === "light" ? "#94a3b855" : "#64748b55"}
            />

            <XAxis
              dataKey="time"
              stroke={theme === "light" ? "#475569" : "#94a3b8"}
              tick={{
                fill: theme === "light" ? "#475569" : "#cbd5e1",
                fontSize: 11,
              }}
              interval={3}
            />

            <YAxis
              stroke={theme === "light" ? "#475569" : "#94a3b8"}
              tick={{
                fill: theme === "light" ? "#475569" : "#cbd5e1",
                fontSize: 12,
              }}
              unit="°"
              width={40}
            />

            <Tooltip
              contentStyle={{
                background: theme === "light" ? "#ffffff" : "#172554",
                border:
                  theme === "light" ? "1px solid #93c5fd" : "1px solid #60a5fa",
                borderRadius: "10px",
                color: theme === "light" ? "#172554" : "white",
              }}
              formatter={(value) => [
                `${Number(value).toFixed(1)}°C`,
                "Temperature",
              ]}
            />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 3, fill: "#38bdf8" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default TemperatureCharts;

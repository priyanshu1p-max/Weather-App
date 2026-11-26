# 🌦️ Weather App

A responsive weather dashboard built with React and Vite. Search for cities, view current weather conditions, explore hourly and five-day forecasts, and check a city's location on an interactive map.

## ✨ Features

- Search weather by city name
- Current weather and feels-like temperature
- Celsius and Fahrenheit toggle
- Hourly weather forecast
- Interactive temperature chart
- Five-day weather forecast
- Weather condition-based animated backgrounds
- Interactive map with city location
- Current location detection
- Recent search history
- Dark and light themes
- Responsive design for mobile and desktop
- Persistent preferences using localStorage

## 🛠️ Technologies Used

- React.js
- Vite
- JavaScript
- CSS Modules
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- React Leaflet
- OpenStreetMap
- Recharts
- Lucide React

## 🌐 APIs Used

**Open-Meteo Geocoding API**

Used to search for cities and retrieve latitude and longitude.

https://geocoding-api.open-meteo.com/v1/search

**Open-Meteo Forecast API**

Used to retrieve current weather, hourly forecast, and daily forecast data.

https://api.open-meteo.com/v1/forecast

**OpenStreetMap**

Used as the map tile provider for displaying city locations.

https://www.openstreetmap.org/

## 🚀 Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd weather-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 📸 Screenshots

Add your screenshots to a `screenshots` folder.

### Dashboard

![Weather Dashboard](./screenshots/dashboard.png)

### Hourly Forecast

![Hourly Forecast](./screenshots/hourly.png)

### Weather Map

![Weather Map](./screenshots/map.png)

### Mobile View

![Mobile View](./screenshots/mobile.png)

## 📁 Project Structure

```text
src/
├── components/
│   ├── Search.jsx
│   ├── Weather.jsx
│   ├── HourlyForecast.jsx
│   ├── TemperatureChart.jsx
│   ├── WeatherEffects.jsx
│   └── WeatherMap.jsx
├── App.jsx
├── App.module.css
└── main.jsx
```

## 💡 Future Improvements

- Weather alerts
- Air quality information
- More detailed weather maps
- Additional forecast options

## 👨‍💻 Author

Priyanshu Chhimwal

## 📄 License

This project is available for educational and personal use.

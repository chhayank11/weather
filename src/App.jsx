import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [clicked, setClicked] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      let res = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=6ab0a868d0f246309f993006252708&q=${city}`
      );
      setClicked(true);
      setData(res.data);
    } catch (err) {
      alert("Failed to fetch weather data");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="searchsection">
        <input
          type="search"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchData}>Search</button>
      </div>

      {isLoading ? (
        <p style={{ textAlign: "center" }}>Loading data...</p>
      ) : (
        clicked && (
          <div className="weather-cards">
            <div className="weather-card">
              <h4>Temperature</h4>
              <p>{data.current["temp_c"]}°C</p>
            </div>
            <div className="weather-card">
              <h4>Humidity</h4>
              <p>{data.current["humidity"]}%</p>
            </div>
            <div className="weather-card">
              <h4>Condition</h4>
              <p>{data.current.condition.text}</p>
            </div>
            <div className="weather-card">
              <h4>Wind Speed</h4>
              <p>{data.current["wind_kph"]}kph</p>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default App;

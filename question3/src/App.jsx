import axios from "axios";
import React, { useEffect, useState } from "react";

const PAGE_SIZE = 10;
const API_KEY =
  "https://currentuvindex.com/api/v1/uvi?latitude=40.6943&longitude=-73.9249";
const App = () => {
  const [forecast, setForecast] = useState([]);
  const [coords, setCoords] = useState({});
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(API_KEY);
        const data = response.data;
        console.log(data);
        if (data.ok) {
          setCoords({ latitude: data.latitude, longitude: data.longitude });
          setForecast(data.forecast);
        } else {
          console.error("Error fetching forecast", data.error);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  // pagination
  console.log(forecast);
  const totalPages = Math.ceil(forecast.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const currentData = forecast.slice(start, start + PAGE_SIZE);

  if (loading) return <h2>Loading data...</h2>;
  return (
    <div style={{ padding: "20px" }}>
      <h1>UV Forecast</h1>
      <h3>Latitude : {coords.latitude}</h3>
      <h3>Longitude : {coords.longitude}</h3>
      {currentData.map((item, i) => (
        <div
          key={i}
          style={{ borderBottom: "1px solid #ccc", padding: "10px" }}>
          <p>
            <strong>Time:</strong> {new Date(item.time).toLocaleString()}
          </p>
          <p>
            <strong>UVI:</strong> {item.uvi}
          </p>
        </div>
      ))}
      {/* pagination */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          {page} / {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

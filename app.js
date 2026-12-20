const output = document.getElementById("output");

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const response = await fetch(url);

    // HTTP status validation (4xx and 5xx)
    if (!response.ok) {
      const kind = response.status >= 500 ? "Server error" : "Client error";
      throw new Error(`${kind}: HTTP ${response.status} ${response.statusText}`);
    }

    // JSON parsing and data extraction
    const data = await response.json();
    const { temperature, windspeed } = data.current_weather;

    output.innerHTML = `
      <p>Temperature: <strong>${temperature} °C</strong></p>
      <p>Wind speed: <strong>${windspeed} km/h</strong></p>
    `;
  } catch (error) {
    // Network failures, bad status codes, or unexpected JSON shape
    output.innerHTML = `<p style="color: red;">Unable to load weather data. ${error.message}</p>`;
  }
}

document.getElementById("fetchBtn").addEventListener("click", () => {
  const [lat, lon] = document.getElementById("city").value.split(",");
  fetchWeather(lat, lon);
});
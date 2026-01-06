async function getWeather() {
  const lat = document.getElementById("lat").value.trim();
  const lon = document.getElementById("lon").value.trim();

  if (!lat || !lon) {
    alert("Please enter both latitude and longitude");
    return;
  }

  const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const reverseGeoURL = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;

  try {

    // Get weather
    const wRes = await fetch(weatherURL);
    const wData = await wRes.json();

    if (!wData.current_weather) {
      document.getElementById("card").innerHTML =
        `<p style="color:red">Weather not available for this location</p>`;
      return;
    }

    // Get city name from coordinates
    const gRes = await fetch(reverseGeoURL);
    const gData = await gRes.json();

    const city = gData.address?.city ||
                 gData.address?.town ||
                 gData.address?.state ||
                 "Unknown Location";

    const temp = wData.current_weather.temperature;
    const wind = wData.current_weather.windspeed;

    // Encode city for URL safety
    const query = encodeURIComponent(`${city} landmark`);
    const imageURL = `https://commons.wikimedia.org/wiki/Special:FilePath/${query}.jpg`;

    document.getElementById("card").innerHTML = `
      <h2>${city}</h2>
      <p>🌡 Temperature: <b>${temp}°C</b></p>
      <p>💨 Wind Speed: <b>${wind} km/h</b></p>
      <img src="${imageURL}" alt="Landmark Image" style="width:300px; border-radius:10px;"/>
    `;

  } catch (err) {
    console.error(err);
    document.getElementById("card").innerHTML =
      `<p style="color:red">Something went wrong. Please try again.</p>`;
  }
}

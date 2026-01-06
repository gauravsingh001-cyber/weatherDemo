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
    const wRes = await fetch(weatherURL);
    const wData = await wRes.json();

    const gRes = await fetch(reverseGeoURL);
    const gData = await gRes.json();

    const city =
      gData.address?.city ||
      gData.address?.town ||
      gData.address?.state ||
      "India";

    const temp = wData.current_weather.temperature;
    const wind = wData.current_weather.windspeed;

    // build query
    const query = encodeURIComponent(`${city} landmark`);

    // PRIMARY IMAGE — Unsplash source
    let imageURL = `https://source.unsplash.com/800x500/?${query}`;

    // FALLBACK — Picsum (always works)
    const fallbackURL = "https://picsum.photos/800/500";

    // Try loading the image before showing it
    const testImg = new Image();
    testImg.onload = function () {
      document.getElementById("card").innerHTML = `
        <h2>${city}</h2>
        <p>🌡 Temperature: <b>${temp}°C</b></p>
        <p>💨 Wind Speed: <b>${wind} km/h</b></p>
        <img src="${imageURL}" style="width:320px;border-radius:12px;margin-top:10px;">
      `;
    };

    testImg.onerror = function () {
      document.getElementById("card").innerHTML = `
        <h2>${city}</h2>
        <p>🌡 Temperature: <b>${temp}°C</b></p>
        <p>💨 Wind Speed: <b>${wind} km/h</b></p>
        <img src="${fallbackURL}" style="width:320px;border-radius:12px;margin-top:10px;">
      `;
    };

    testImg.src = imageURL;

  } catch (err) {
    console.error(err);
    document.getElementById("card").innerHTML =
      '<p style="color:red">Something went wrong</p>';
  }
}

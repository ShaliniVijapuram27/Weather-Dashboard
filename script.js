async function getWeather() {
    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();

    if (!city) {
        alert("Enter a city name");
        return;
    }

    try {
        // Encode city safely
        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) throw new Error("Geocoding failed");

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found");
            return;
        }

        const { latitude, longitude, name, country } =
            geoData.results[0];

        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) throw new Error("Weather fetch failed");

        const weatherData = await weatherResponse.json();
        const weather = weatherData.current_weather;

        document.getElementById("city").innerText =
            `City: ${name}, ${country}`;

        document.getElementById("temperature").innerText =
            `Temperature: ${weather.temperature} °C`;

        document.getElementById("wind").innerText =
            `Wind Speed: ${weather.windspeed} km/h`;

        document.getElementById("time").innerText =
            `Time: ${weather.time}`;

    } catch (error) {
        console.log(error);
        alert("Error fetching weather. Check internet or city name.");
    }
}


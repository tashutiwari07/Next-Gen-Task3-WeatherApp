const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

const weatherInfo = document.getElementById("weatherInfo");

// Function to get weather information
const getWeather = async (city) => {
    try {
        message.innerText = "Loading weather...";
        weatherInfo.style.display = "none";

        // Step 1: Get city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        // Destructuring
        const { name, latitude, longitude, country } = geoData.results[0];

        // Step 2: Get weather using coordinates
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const {
            temperature_2m,
            relative_humidity_2m,
            apparent_temperature,
            weather_code,
            wind_speed_10m
        } = weatherData.current;

        // Step 3: Display weather information
        document.getElementById("cityName").innerText =
            `${name}, ${country}`;

        document.getElementById("temperature").innerText =
            `${temperature_2m}°C`;

        document.getElementById("feelsLike").innerText =
            `${apparent_temperature}°C`;

        document.getElementById("humidity").innerText =
            `${relative_humidity_2m}%`;

        document.getElementById("windSpeed").innerText =
            `${wind_speed_10m} km/h`;

        // Weather condition
        const weather = getWeatherCondition(weather_code);

        document.getElementById("description").innerText =
            weather.description;

        document.getElementById("weatherIcon").innerText =
            weather.icon;

        message.innerText = "";
        weatherInfo.style.display = "block";

    } catch (error) {
        message.innerText = error.message;
    }
};

// Function to identify weather condition
const getWeatherCondition = (code) => {

    if (code === 0) {
        return { description: "Clear Sky", icon: "☀️" };
    }

    if ([1, 2, 3].includes(code)) {
        return { description: "Partly Cloudy", icon: "⛅" };
    }

    if ([45, 48].includes(code)) {
        return { description: "Foggy", icon: "🌫️" };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return { description: "Drizzle", icon: "🌦️" };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return { description: "Rainy", icon: "🌧️" };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return { description: "Snowy", icon: "❄️" };
    }

    if ([95, 96, 99].includes(code)) {
        return { description: "Thunderstorm", icon: "⛈️" };
    }

    return { description: "Unknown Weather", icon: "🌤️" };
};

// Search button event
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        message.innerText = "Please enter a city name!";
        weatherInfo.style.display = "none";
        return;
    }

    getWeather(city);
});

// Search using Enter key
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});
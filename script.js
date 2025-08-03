const apiKey = "2f722cb503a140d0f8a8ae16a21b70c0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherCard = document.querySelector(".weather-card");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").textContent = data.main.humidity + "%";
        document.querySelector(".windspeed").textContent = data.wind.speed + " km/hr";
        document.querySelector(".visibility").textContent = (data.visibility / 1000).toFixed(2) + " km";
        document.querySelector(".pressure").textContent = data.main.pressure + " hPa";

        const temp = data.main.temp;

        // Remove existing weather classes
        weatherCard.classList.remove("sunny", "rainy", "snowy", "cloudy", "clear");

        // Add appropriate weather class based on temperature
        if (temp < 10) {
            weatherCard.classList.add("cloudy");
        } else if (temp >= 10 && temp <= 20) {
            weatherCard.classList.add("rainy");
        } else if (temp > 20) {
            weatherCard.classList.add("clear");
        }

        document.querySelector(".error").classList.add("d-none");
        document.querySelector(".weather").classList.remove("d-none");
    } catch (error) {
        document.querySelector(".error").classList.remove("d-none");
        document.querySelector(".weather").classList.add("d-none");
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
    if (city) checkWeather(city);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = searchBox.value.trim();
        if (city) checkWeather(city);
    }
});
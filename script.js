const apiKey = "46d9f7e040da96ac796a1906595bf536";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";
const form = document.querySelector("form");
const input = form.querySelector("input");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  updateWeather(input.value);
  input.value = "";
});

const checkWeather = async (city) => {
  const response = await fetch(apiUrl + `&q=${city}` + `&appid=${apiKey}`);

  let data = await response.json();
  return data;
};

const updateWeather = async (city) => {
  const weather = await checkWeather(city);
  const weatherInfo = document.querySelector(".weather");
  weatherInfo.innerHTML = `
  <img src="images/${weather.weather[0].main.toLowerCase()}.png" class="weather-icon" />
  <h1 class="temp">${weather.name}</h1>
  <h2 class="city">${Math.round(weather.main.temp)}°C</h2>
  <div class="details">
      <div class="col">
          <img src="images/humidity.png" />
          <div>
              <p class="humidity">${weather.main.humidity}%</p>
              <p>Humidity</p>
          </div>
      </div>

      <div class="col">
          <img src="images/wind.png" />
          <div>
              <p class="wind">${weather.wind.speed} km/h</p>
              <p>Wind speed</p>
          </div>
      </div>
  </div>
  `;
};

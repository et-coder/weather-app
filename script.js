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
  document.querySelector(".city").textContent = `${weather.name}`;
  document.querySelector(".temp").textContent = `${weather.main.temp} °C`;
  document.querySelector(".humidity").textContent = `${weather.main.humidity}%`;
  document.querySelector(".wind").textContent = `${weather.wind.speed} km/h`;
};

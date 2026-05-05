async function getWeather() {
  let city = document.getElementById("city").value;
  let result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = " Enter city name";
    return;
  }

  result.innerHTML = " Loading...";

  let apiKey = "4690d0d9425bc91d91b52a8431128268";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    if (data.cod == 401) {
      result.innerHTML = " API not active yet";
      return;
    }

    if (data.cod == 404) {
      result.innerHTML = "City not found";
      return;
    }

 
    let icon = data.weather[0].icon;
    let iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  
    let condition = data.weather[0].main;

    if (condition === "Clear") {
      document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
    } else if (condition === "Clouds") {
      document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
    } else if (condition === "Rain") {
      document.body.style.background = "linear-gradient(to right, #4e54c8, #8f94fb)";
    } else {
      document.body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
    }

  
    result.innerHTML = `
      <h3>${data.name}</h3>
      <img src="${iconUrl}">
      <p>🌡 Temp: ${data.main.temp}°C</p>
      <p>🌥 ${data.weather[0].description}</p>
    `;

  } catch (error) {
    result.innerHTML = " Error fetching data";
  }
}


document.getElementById("city").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    getWeather();
  }
});
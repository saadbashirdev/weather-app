// API KEY
const API_KEY =
'S7ENBAUGZHV8NVHYZMDY2J4DZ';


// GET WEATHER
async function getWeather(){

  // City Input
  const city =
  document.getElementById("city").value;

  // Loader
  const loader =
  document.getElementById("loader");

  // Weather Data
  const weatherData =
  document.getElementById("weatherData");

  // Show Loader
  loader.classList.remove("d-none");

  // Hide Weather Data
  weatherData.classList.add("d-none");

  // API URL
  const apiUrl =
  `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&key=${API_KEY}&contentType=json`;

  try{

    // Fetch API
    const response =
    await fetch(apiUrl);

    // Error Handling
    if(!response.ok){

      throw new Error(
      "City not found");
    }

    // Convert JSON
    const data =
    await response.json();

    // Current Weather
    const current =
    data.currentConditions;

    // Hide Loader
    loader.classList.add("d-none");

    // Show Weather Data
    weatherData.classList.remove("d-none");

    // City Name
    document.getElementById("cityName").innerHTML =
    data.address;

    // Temperature
    document.getElementById("temperature").innerHTML =
    current.temp + "°C";

    // Condition
    document.getElementById("condition").innerHTML =
    current.conditions;

    // Humidity
    document.getElementById("humidity").innerHTML =
    "Humidity: " +
    current.humidity + "%";

    // Wind Speed
    document.getElementById("wind").innerHTML =
    "Wind Speed: " +
    current.windspeed + " km/h";

    // Feels Like
    document.getElementById("feelsLike").innerHTML =
    "Feels Like: " +
    current.feelslike + "°C";

  }

  catch(error){

    loader.classList.add("d-none");

    alert(
    "Error fetching weather data!");
  }

}
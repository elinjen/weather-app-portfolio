const apiKey = import.meta.env.VITE_OPEN_WEATHER_KEY;

//Handle search
const button = document.querySelector('.material-symbols-outlined');
 const cityInput = document.getElementById('city-input');

function handleSearch() {
   const inputValue = cityInput.value;
if (inputValue !== null) {
  fetchWeather(inputValue);
  inputValue = ''
} 
}

button.addEventListener('click', handleSearch)

//Fetch weather data
async function fetchWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    const response = await fetch(apiUrl);

    if (response.ok) {
        const data = await response.json();
        console.log(data)
        const weatherIcon = getWeatherIcon(data)
        displayWeather(data, weatherIcon);
        
    } else {
        displayError()
        throw new Error('Error, try again.')
        
    }
}
function getWeatherIcon(data) {
   
 const id = data.weather[0].id

let weatherIcon;
    
 switch (true) {
  case (id >= 200 && id < 300):
     weatherIcon = 'thunder.png'
     break;
  case (id >= 300 && id < 600):
     weatherIcon = 'rainy.png'
     break;
  case (id >= 600 && id < 700):
     weatherIcon = 'snowy.png'
     break;
  case (id >= 700 && id < 800):
     weatherIcon = 'misty.png'
     break;
  case (id === 800):
     weatherIcon = 'sunny.png'
     break;
  case (id > 800 && id < 900):
     weatherIcon = 'sun-cloud.png'
     break;
    default:
         weatherIcon = ''
         break;
 }
 return weatherIcon
  
}

//Display data
function displayWeather(data, weatherIcon) {
    //Make weather page visible
    document.querySelector('.weather-page').style.display ='flex';
    //Make start page invisible
    document.querySelector('.start-page').style.display ='none';
    //City
    document.querySelector('.city-name').textContent = data.name;
    //Time
    const time = new Date().toDateString()
    document.querySelector('.date').textContent = time;
    //Temp
    const temp = data.main.temp;
    document.querySelector('.temp').textContent = Math.round(temp) + ' °C';
    //Description
    const description = data.weather[0].description
    document.querySelector('.description').textContent = description;
    //Weather Icon
    const img = document.querySelector('.weather-icon');
    img.src = weatherIcon;
    //Wind
    const wind = data.wind.speed;
    document.querySelector('.wind').textContent = wind.toFixed(1) + ' m/s';
    //Humidity
    const humidity = data.main.humidity
    document.querySelector('.humidity').textContent = humidity + '%';
    //Pressure
    const pressure = data.main.pressure
    document.querySelector('.pressure').textContent = pressure + ' hPa';

}

function displayError() {

    const errorImg = document.querySelector('.error-page');
    if (errorImg){
    errorImg.style.display = 'flex';
    document.querySelector('.weather-page').style.display ='none';
    document.querySelector('.start-page').style.display ='none';

    } else {
        console.log('error img not found')
    }
}



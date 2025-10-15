const apiKey="f910d97014e0977c7617a2ffe6d0ca32";
const form = document.querySelector("form");

form.addEventListener('submit',function(e){
   e.preventDefault();
   const cityName=document.getElementById('city-name').value;
   getWeatherData(cityName);
})

async function getWeatherData(cityName){
   try{
   
let url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;
const response=await fetch(url);
const data=await response.json();  
showWeatherInfo(data);
}
catch(err){
   alert('Sorry! City is not in my database..')
}
}

function showWeatherInfo(data){
   console.log(data)
   const weatherInfo=document.getElementById('weather-info');
   let imgIcon="http://openweathermap.org/img/w/"+data.weather[0].icon+".png";
   
   weatherInfo.innerHTML=`
   <h2>Country Code:${data.sys.country}</h2>
   <h3>CityName:${data.name}
   <p>Temperature:${data.main.temp}&degF|${Math.round(data.main.temp-273.15)}&degC</p></h3> 
   <p>Humidity:${data.main.humidity}%</p>
   <p>Pressure:${data.main.pressure}hPa</p>
   <p>Weather:${data.weather[0].description}<image src=${imgIcon} height=25 width=50></p>



   `
}
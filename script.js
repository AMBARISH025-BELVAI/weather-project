async function getWeather(){

let city =
document.getElementById("city").value;

let apiKey = "80e978d45b18ccbbdbb343a7ed52209c"; // Replace with your OpenWeatherMap API key

let url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response =
await fetch(url);

if(!response.ok){

throw new Error("City not found");

}

let data =
await response.json();

document.getElementById("weather").innerHTML=

`
<h2>${data.name}</h2>

<p>🌡 Temperature :
${data.main.temp} °C</p>

<p>☁ Weather :
${data.weather[0].main}</p>

<p>💧 Humidity :
${data.main.humidity}%</p>

<p>🌬 Wind :
${data.wind.speed} km/h</p>

`;

}

catch(error){

document.getElementById("weather").innerHTML=

"<h3>❌ City Not Found</h3>";

}

}

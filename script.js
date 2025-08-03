const apiKey = '75cfe608e401b78b04a379505d4a1121';

function getWeatherByCity() {
    const city = document.getElementById('cityInput').value;
    if (!city) return alert('Enter a city!');
    showSpinner();
    fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
}

function getWeatherByLocation() {
    if (!navigator.geolocation) return alert('Geolocation not supported.');
    showSpinner();
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`);
    });
}

function fetchWeather(url) {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            hideSpinner();
            if (data.cod !== 200) {
                document.getElementById('weatherResult').innerHTML = `❌ ${data.message}`;
                return;
            }
            document.getElementById('weatherResult').innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        <p><strong>${data.weather[0].main}</strong>: ${data.weather[0].description}</p>
        <p>🌡️ Temp: ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      `;
        })
        .catch(() => {
            hideSpinner();
            document.getElementById('weatherResult').innerHTML = '⚠️ Error fetching data.';
        });
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
}

function showSpinner() {
    document.getElementById('spinner').classList.remove('hidden');
}

function hideSpinner() {
    document.getElementById('spinner').classList.add('hidden');
}

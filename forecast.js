const apiKey = '75cfe608e401b78b04a379505d4a1121';

function getForecast() {
    const city = document.getElementById('forecastCity').value;
    if (!city) return alert('Enter a city!');
    showSpinner();
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            hideSpinner();
            if (data.cod !== "200") {
                document.getElementById('forecastResult').innerHTML = `❌ ${data.message}`;
                return;
            }
            const forecastHTML = data.list
                .filter((_, index) => index % 8 === 0)
                .map(item => `
          <div class="forecast-item">
            <h4>${new Date(item.dt_txt).toDateString()}</h4>
            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png"/>
            <p><strong>${item.weather[0].main}</strong></p>
            <p>🌡️ ${item.main.temp} °C</p>
            <p>💧 ${item.main.humidity}%</p>
            <p>🌬️ ${item.wind.speed} m/s</p>
          </div>
        `).join('');
            document.getElementById('forecastResult').innerHTML = forecastHTML;
        })
        .catch(() => {
            hideSpinner();
            document.getElementById('forecastResult').innerHTML = '⚠️ Error fetching forecast.';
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

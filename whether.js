// 🌍 Load Indian states and their main cities
const indiaLocations = {
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem", "Erode", "Tirunelveli","Ooty"],
    "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangalore", "Hubli"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini", "Saket"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"]
};

const stateSelect = document.getElementById('stateSelect');
const citySelect = document.getElementById('citySelect');
const weatherResult = document.getElementById('weatherResult');
const loading = document.getElementById('loading');

// Populate state dropdown
for (let state in indiaLocations) {
    const opt = document.createElement('option');
    opt.value = state;
    opt.textContent = state;
    stateSelect.appendChild(opt);
}

// Update cities when state changes
stateSelect.addEventListener('change', () => {
    citySelect.innerHTML = '<option value="">-- Select City --</option>';
    const cities = indiaLocations[stateSelect.value] || [];
    cities.forEach(city => {
        const opt = document.createElement('option');
        opt.value = city;
        opt.textContent = city;
        citySelect.appendChild(opt);
    });
});


const API_KEY = "0b5d5ec3ee9b7cd067da65571b6503ad"; //  API key

async function getWeather(city) {
    try {
        loading.style.display = 'block';
        weatherResult.innerHTML = "";
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`);
        const data = await res.json();
        loading.style.display = 'none';

        if (data.cod !== 200) {
            weatherResult.innerHTML = `<p style="color:red;">❌ ${data.message}</p>`;
            return;
        }

        const { name, main, weather, wind } = data;

        weatherResult.innerHTML = `
            <h2>${name}</h2>
            <p><b>Temperature:</b> ${main.temp} °C</p>
            <p><b>Feels Like:</b> ${main.feels_like} °C</p>
            <p><b>Humidity:</b> ${main.humidity}%</p>
            <p><b>Weather:</b> ${weather[0].description}</p>
            <p><b>Wind Speed:</b> ${wind.speed} m/s</p>
        `;
    } catch (err) {
        loading.style.display = 'none';
        weatherResult.innerHTML = `<p style="color:red;">⚠️ Unable to fetch data. Check your connection.</p>`;
    }
}

// On click - show weather
document.getElementById('checkWeather').addEventListener('click', () => {
    const city = citySelect.value;
    if (!city) {
        weatherResult.innerHTML = `<p style="color:red;">Please select a city!</p>`;
        return;
    }
    getWeather(city);
});


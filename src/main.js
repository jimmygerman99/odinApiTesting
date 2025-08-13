
//Handle Form Submit
const formSubmit = document.getElementById('weatherSub');
const cityInput = document.getElementById('cityInput');
const info = document.getElementsByClassName('weatherInfo');
const STATES = {
    EMPTY: 'empty',
    LOADING: 'loading',
    READY: 'ready'
};
let currentState = STATES.EMPTY;

function setState(newState) {
    if (!Object.values(STATES).includes(newState)) {
      console.warn(`Invalid state: ${newState}`);
      return;
    }
    currentState = newState;
    document.documentElement.dataset.state = newState;
    console.log(`State changed to: ${newState}`);
  }

formSubmit.addEventListener('click', (e) => {
    e.preventDefault();

    const cityName = cityInput.value;
    if(!cityName){
        console.log("Must enter a city")
        setState(STATES.EMPTY);
        return;
    }
    setState(STATES.LOADING);
    setTimeout(() => {getLocationWeather(cityName)}, 1000);
});

console.log("hello");
async function getLocationWeather(city){
    const api_key =`HEW9Y2UBYC98JAMDQBGHNZSLH`
    const base = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?key=`
    const url = base+api_key;
    try {
        const response = await fetch(url);
        
        const data = await response.json();

        if (!response.ok) {
            console.log('API error:', response.status, data?.message || response.statusText);
            setState(STATES.EMPTY);
            return;
        }
        console.log("Weather data:", data);
        setState(STATES.READY);
        console.log("Current state is", currentState);
        populateWeather(data);
    } catch (err){
        console.log("Error fetching weather", err);
        setState(STATES.EMPTY);
    }
}
function populateWeather(data) {
    // Grab targets
    const locEl   = document.getElementById('location');
    const latEl = document.getElementById('lat');
    const nowEl   = document.getElementById('now');
    const tomorrowEl = document.getElementById('tomorrow');
  
    const loc = data.address;
    const current = data.currentConditions;
    const lat = data.latitude;
    const long = data.longitude;
    const tomorrow   = Array.isArray(data?.days) ? data.days[0] : null;
  

    locEl.textContent = loc;

    latEl.textContent = 'Coordinates: ' + lat + ' , ' + long;
    if (current) {
      const temp = (current.temp);
      const feels = (current.feelslike);
      const cond = (current.conditions);
      nowEl.textContent = `Now: ${temp}° (feels ${feels}°), ${cond}`;
    } else {
      nowEl.textContent = 'Now: —';
    }
  
    if (tomorrow) {
      const hi   = (tomorrow.tempmax);
      const lo   = (tomorrow.tempmin);
      const cond = (tomorrow.conditions);
      tomorrowEl.textContent = `Tomorrow: High ${hi}°, Low ${lo}°, ${cond}`;
    } else {
      tomorrowEl.textContent = 'Tomorrow: —';
    }
  }

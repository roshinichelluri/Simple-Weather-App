import SearchBox from './SearchBox.jsx';
import InfoBox from './InfoBox.jsx';
import { useState, useEffect } from "react"; 
export default function WeatherApp() {
    let [WeatherInfo, setWeatherInfo] = useState(null);

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    useEffect(() => {
            navigator.geolocation.getCurrentPosition(async (pos) => {
            let lat = pos.coords.latitude;
            let lon = pos.coords.longitude;
            const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
            const API_URL = import.meta.env.VITE_WEATHER_API_URL;
            try{
                let response = await fetch(
                    `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
                );

                let json = await response.json();

                let result = {
                    city: json.name,
                    temp: json.main.temp,
                    tempMin: json.main.temp_min,
                    tempMax: json.main.temp_max,
                    humidity: json.main.humidity,
                    feelslike: json.main.feels_like,
                    weather: json.weather[0].description,
                };
                setWeatherInfo(result);
            }catch(err){
                console.log("Location fetch Error");
            }
        });
    }, []);
    return (
        <div style = {{textAlign : "center"}}>
            <h1>Weather App using API</h1>

            <SearchBox updateInfo = {updateInfo}/>

            {WeatherInfo ? (<InfoBox info = {WeatherInfo}/>) : 
                            (<p>Start Searching a city to see Weather</p>)}
        </div>
    )
}
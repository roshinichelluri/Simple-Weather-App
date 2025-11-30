import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import {useState} from 'react';

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const API_URL = import.meta.env.VITE_WEATHER_API_URL;

    let getWeatherInfo = async () => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            let result = {
                city : city,
                temp : jsonResponse.main.temp,
                tempMin : jsonResponse.main.temp_min,
                tempMax : jsonResponse.main.temp_max,
                humidity : jsonResponse.main.humidity,
                feelslike : jsonResponse.main.feels_like,
                weather : jsonResponse.weather[0].description,
            };
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }
    }


    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try{
            event.preventDefault();
            setError(false);
            let newInfo = await getWeatherInfo();
            if (newInfo) {
                updateInfo(newInfo);
                setCity("");
            }
            setCity("");
        }catch(err){
            setError(true);
            setCity("");
        }
    }


    return(
        <div className="SearchBox">
            <p>Search City for weather</p>
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br></br>
                <br></br>
                <Button 
                    variant="contained" 
                    type="submit"
                >
                    Search
                </Button>
                {error && <p style={{color:"red"}}>No such place exists in our API.</p>}
            </form>
        </div>
    )
}
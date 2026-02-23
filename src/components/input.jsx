import React, { useState } from 'react'
import axios from 'axios';
import './input.css';

function Input() {
    const [cityName, setCityName] = useState('');
    const [weather, setWeather] = useState(null);
    const [theme, setTheme] = useState('dark');

    function setDarkTheme() {
        setTheme('dark');
    }

    function setLightTheme() {
        setTheme('light');
    }

    function weatherRequest(e) {
        e.preventDefault();

        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=a0f524f58297c93b6d7aa3bec7b02faa&units=metric`)
            .then(function (response) {
                setWeather(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
    }

    return (
        <div className={`app ${theme}`}>
            <div className='card'>

                <h1 className='heading'>Weather Application</h1>

                <div className='themeButtons'>
                    <button className='lightBtn' onClick={setLightTheme}>Light</button>
                    <button className='darkBtn' onClick={setDarkTheme}>Dark</button>
                </div>

                <form className='formWeather' onSubmit={weatherRequest}>
                    <label htmlFor="cityName">City Name</label>
                    <input
                        type="text"
                        name='cityName'
                        id='cityName'
                        value={cityName}
                        onChange={(e) => setCityName(e.target.value)}
                        placeholder='Enter city name'
                        required
                    />
                    <button className='submitButton' type='submit'>Get Weather</button>
                </form>

                {weather && (
                    <div className='outputWeather'>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>Weather</p>
                            <p className='weatherValue'>{weather.weather[0].description}</p>
                        </div>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>Temperature</p>
                            <p className='weatherValue'>{weather.main.temp} °C</p>
                        </div>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>Wind Speed</p>
                            <p className='weatherValue'>{weather.wind.speed} m/s</p>
                        </div>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>Visibility</p>
                            <p className='weatherValue'>{weather.visibility} m</p>
                        </div>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>Country</p>
                            <p className='weatherValue'>{weather.sys.country}</p>
                        </div>
                        <div className='weatherRow'>
                            <p className='weatherLabel'>City</p>
                            <p className='weatherValue'>{weather.name}</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}

export default Input;
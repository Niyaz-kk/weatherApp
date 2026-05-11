import React, { useState } from "react";
import { useWeatherStore } from "../store/store";
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiFog, WiThunderstorm } from "react-icons/wi";

const WeatherApp: React.FC = () => {
    const [city, setCity] = useState('');
    const { weather, loading, error, fetchWeather } = useWeatherStore();


    const getIcon = (main: string) => {
        switch (main) {
            case 'Clear': return <WiDaySunny className="text-yellow-400 text-8xl mx-auto" />;
            case 'Clouds': return <WiCloudy className="text-gray-400 text-8xl mx-auto" />;
            case 'Rain': return <WiRain className="text-blue-400 text-8xl mx-auto" />;
            case 'Drizzle': return <WiRain className="text-blue-300 text-8xl mx-auto" />;
            case 'Snow': return <WiSnow className="text-white text-8xl mx-auto" />;
            case 'Thunderstorm': return <WiThunderstorm className="text-purple-400 text-8xl mx-auto" />;
            case 'Atmosphere': case 'Mist': case 'Fog': case 'Haze': return <WiFog className="text-gray-300 text-8xl mx-auto" />;
            default: return <WiDaySunny className="text-yellow-400 text-8xl mx-auto" />;
        }
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        if (city.trim()) fetchWeather(city);
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-6">
            <h1 className="text-3xl font-bold mb-8 text-blue-400 tracking-widest">WEATHER NEWS</h1>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-10 w-full max-w-md">
                <input
                    type="text"
                    placeholder="Enter city name..."
                    className="flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 transition-all"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 font-bold 
             transition-all duration-300 transform hover:scale-105 active:scale-95 
             shadow-lg hover:shadow-blue-500/50">SEARCH</button>
            </form>

            {loading && (
                <div className="animate-pulse text-blue-400 font-medium">Please Wait....</div>
            )}

            {error && (
                <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-md border border-red-500/50">
                    {error}
                </div>
            )}

            {weather && !loading && (
                <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl w-full max-w-sm text-center border border-slate-700 transform transition-all hover:scale-105">
                    <h2 className="text-2xl font-semibold text-blue-300">{weather.name}</h2>


                    <div className="my-4">
                        {getIcon(weather.weather[0].main)}
                    </div>

                    <p className="text-6xl font-bold mb-2">{Math.round(weather.main.temp)}°C</p>
                    <p className="text-slate-400 capitalize mb-6 text-lg">{weather.weather[0].description}</p>

                    <div className="flex justify-around border-t border-slate-700 pt-6">
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Humidity</p>
                            <p className="font-bold text-lg">{weather.main.humidity}%</p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Wind Speed</p>
                            <p className="font-bold text-lg">{weather.wind.speed} m/s</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeatherApp;

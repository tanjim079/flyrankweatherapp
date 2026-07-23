import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import SearchHistory from '../components/SearchHistory';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import ForecastCard from '../components/ForecastCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { weatherApi } from '../services/weatherApi';

const HISTORY_KEY = 'weather_search_history';

const Home = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse search history', e);
      }
    }
  }, []);

  const saveHistory = (city) => {
    const newHistory = [city, ...history.filter(h => h.toLowerCase() !== city.toLowerCase())].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  const fetchWeather = async (city) => {
    setIsLoading(true);
    setError(null);
    setCurrentWeather(null);
    setForecast(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherApi.getCurrentWeather(city),
        weatherApi.getForecast(city)
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      saveHistory(weatherData.name); // use correct capitalized name from API
    } catch (err) {
      setError(err.message || 'An error occurred while fetching weather data.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto pb-12 transition-all duration-500">
      
      {/* Header section (hidden when showing results to save space, or kept small) */}
      <div className={`text-center transition-all duration-500 ${currentWeather ? 'pt-4' : 'pt-20 pb-8'}`}>
        {!currentWeather && (
          <>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Weather Dashboard
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
              Get real-time weather updates and 5-day forecasts for any city in the world.
            </p>
          </>
        )}
        
        <SearchBar onSearch={fetchWeather} isLoading={isLoading} />
        <SearchHistory 
          history={history} 
          onSelect={fetchWeather} 
          onClear={clearHistory} 
        />
      </div>

      {isLoading && <Loader message="Fetching latest weather data..." />}
      
      {error && <ErrorMessage message={error} />}

      {currentWeather && !isLoading && !error && (
        <div className="transition-all duration-500 ease-in-out">
          <CurrentWeather data={currentWeather} />
          <WeatherDetails data={currentWeather} />
          <ForecastCard data={forecast} />
        </div>
      )}
      
    </div>
  );
};

export default Home;

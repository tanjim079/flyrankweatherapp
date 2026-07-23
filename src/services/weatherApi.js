import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherClient = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric', // Use Celsius by default
  },
});

export const weatherApi = {
  /**
   * Fetch current weather for a specific city
   * @param {string} city - The city name
   * @returns {Promise<Object>} Weather data
   */
  getCurrentWeather: async (city) => {
    try {
      const response = await weatherClient.get('/weather', {
        params: { q: city },
      });
      return response.data;
    } catch (error) {
      handleApiError(error, 'current weather');
    }
  },

  /**
   * Fetch 5-day forecast for a specific city
   * @param {string} city - The city name
   * @returns {Promise<Object>} Forecast data
   */
  getForecast: async (city) => {
    try {
      const response = await weatherClient.get('/forecast', {
        params: { q: city },
      });
      return response.data;
    } catch (error) {
      handleApiError(error, 'forecast');
    }
  },
};

const handleApiError = (error, context) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    if (error.response.status === 404) {
      throw new Error(`City not found. Please try again.`);
    } else if (error.response.status === 401) {
      throw new Error(`Invalid API key. Please check your configuration.`);
    }
    throw new Error(error.response.data.message || `Failed to fetch ${context}.`);
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error('Network error. Please check your internet connection.');
  } else {
    // Something happened in setting up the request that triggered an Error
    throw new Error(error.message || `An error occurred while fetching ${context}.`);
  }
};

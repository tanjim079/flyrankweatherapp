# 🌦️ Weather Dashboard

A modern and responsive Weather Dashboard built with **React** and **Vite** that allows users to search for weather information for any city worldwide. The application displays current weather conditions, a 5-day forecast, and maintains a history of recent searches for quick access.

---

## 📸 Overview

This project was developed as part of an AI-assisted development assignment. AI was used as a development assistant to accelerate implementation, while the generated code was reviewed, tested, and refined before completion.

---

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature
- ☁️ Weather condition with icon
- 🤗 Feels Like temperature
- 💧 Humidity
- 🌬️ Wind Speed
- 📊 Atmospheric Pressure
- 👀 Visibility
- 📅 5-Day Weather Forecast
- 🕒 Recent Search History
- 🌙 Dark / ☀️ Light Theme Toggle
- ⏳ Loading Indicator
- ❌ Error Handling for invalid cities
- 📱 Fully Responsive Design

---

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router
- Axios
- OpenWeatherMap API

---

## 📂 Project Structure

```
src/
├── assets/
├── components/
│   ├── Navbar
│   ├── SearchBar
│   ├── CurrentWeather
│   ├── ForecastCard
│   ├── WeatherDetails
│   ├── SearchHistory
│   ├── Loader
│   ├── ErrorMessage
│   └── ThemeToggle
├── hooks/
├── pages/
├── services/
├── utils/
├── App.jsx
└── main.jsx
```

---

## 🚀 Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate to the project

```bash
cd weather-dashboard
```

Install dependencies

```bash
npm install
```

Create a `.env` file in the project root.

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

Start the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## 🌐 Weather API

This project uses the **OpenWeatherMap API**.

Steps to obtain an API key:

1. Create an account on OpenWeatherMap.
2. Generate an API key.
3. Add the key to the `.env` file.

Example:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

---

## 🤖 AI Assistance

AI was used as a development assistant throughout the project.

It assisted with:

- Project setup
- Folder structure planning
- Component generation
- API integration
- React Hooks implementation
- Responsive UI development
- Debugging suggestions
- Code refactoring recommendations
- Styling improvements

All AI-generated code was reviewed, tested, and integrated after verification.

---

## ✍️ Manual Improvements

After reviewing the AI-generated implementation, the following improvements were made:

- Reviewed generated code for correctness.
- Organized components into a reusable structure.
- Removed unnecessary code and imports where applicable.
- Verified responsive behavior across different screen sizes.
- Tested API integration and error handling.
- Improved overall readability and maintainability.

---

## 📚 Learning Outcomes

This project demonstrates:

- React component-based architecture
- State management with Hooks
- API integration using Axios
- Environment variable management
- Responsive UI development
- Error handling
- Local Storage usage
- AI-assisted software development workflow

---

## 📄 License

This project was developed for educational purposes as part of an AI-assisted React application assignment.

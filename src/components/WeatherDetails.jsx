import { Droplets, Wind, Gauge, Eye } from 'lucide-react';

const WeatherDetails = ({ data }) => {
  if (!data) return null;

  const { main, wind, visibility } = data;
  
  const details = [
    {
      label: 'Humidity',
      value: `${main.humidity}%`,
      icon: Droplets,
      color: 'text-blue-500',
    },
    {
      label: 'Wind Speed',
      value: `${wind.speed} m/s`,
      icon: Wind,
      color: 'text-teal-500',
    },
    {
      label: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: 'text-purple-500',
    },
    {
      label: 'Visibility',
      value: `${(visibility / 1000).toFixed(1)} km`,
      icon: Eye,
      color: 'text-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {details.map((detail, index) => {
        const Icon = detail.icon;
        return (
          <div 
            key={index} 
            className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-shadow"
          >
            <div className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 ${detail.color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {detail.label}
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {detail.value}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default WeatherDetails;

import { format, parseISO } from 'date-fns';

const ForecastCard = ({ data }) => {
  if (!data || !data.list) return null;

  // Filter the forecast to get one reading per day (e.g., around noon)
  // The API returns data every 3 hours
  const dailyForecasts = data.list.filter((reading) => 
    reading.dt_txt.includes('12:00:00')
  ).slice(0, 5);

  // If the current time is past 12:00, we might miss today or get less than 5 days
  // A robust fallback is to just take the first reading of each day
  const groupedForecasts = data.list.reduce((acc, current) => {
    const date = current.dt_txt.split(' ')[0];
    if (!acc[date]) {
      acc[date] = current;
    }
    return acc;
  }, {});

  const forecastList = Object.values(groupedForecasts).slice(1, 6); // next 5 days

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700/50 mt-6">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
        5-Day Forecast
      </h3>
      
      <div className="flex justify-between gap-4 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
        {forecastList.map((item, index) => {
          const date = parseISO(item.dt_txt);
          const iconCode = item.weather[0]?.icon;
          const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;
          const temp = Math.round(item.main.temp);
          const dayName = format(date, 'EEE');
          const dateStr = format(date, 'MMM d');

          return (
            <div 
              key={index} 
              className="flex flex-col items-center flex-shrink-0 min-w-[80px]"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                {dayName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                {dateStr}
              </p>
              
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-full p-2 mb-2">
                <img 
                  src={iconUrl} 
                  alt={item.weather[0]?.description} 
                  className="w-10 h-10"
                />
              </div>
              
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                {temp}&deg;
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;

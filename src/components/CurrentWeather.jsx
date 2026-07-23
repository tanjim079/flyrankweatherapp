const CurrentWeather = ({ data }) => {
  if (!data) return null;

  const { name, sys, main, weather } = data;
  const temp = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);
  const condition = weather[0]?.main;
  const description = weather[0]?.description;
  const iconCode = weather[0]?.icon;

  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {name}, {sys.country}
            </h2>
            <p className="text-blue-100 mt-1 capitalize text-lg">{description}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-2 -mt-4 -mr-4 md:m-0">
            <img 
              src={iconUrl} 
              alt={condition} 
              className="w-20 h-20 md:w-24 md:h-24 drop-shadow-lg"
            />
          </div>
        </div>

        <div className="mt-8 flex items-end gap-4">
          <div className="text-7xl md:text-8xl font-black tracking-tighter">
            {temp}&deg;
          </div>
          <div className="mb-2 md:mb-3 text-blue-100 text-lg md:text-xl font-medium">
            Feels like {feelsLike}&deg;
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;

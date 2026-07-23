import { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() && !isLoading) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group">
      <div className="relative flex items-center w-full h-14 rounded-2xl focus-within:shadow-lg bg-white dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-slate-700 transition-shadow duration-300">
        <div className="grid place-items-center h-full w-14 text-slate-400">
          <Search className="w-6 h-6" />
        </div>

        <input
          className="peer h-full w-full outline-none text-base text-slate-700 dark:text-slate-200 bg-transparent pr-4"
          type="text"
          id="search"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          disabled={isLoading}
          autoComplete="off"
        />
        
        <button
          type="submit"
          disabled={!city.trim() || isLoading}
          className="mr-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-xl font-medium transition-colors duration-200"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;

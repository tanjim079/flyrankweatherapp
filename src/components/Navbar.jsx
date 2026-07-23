import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { Sun, Moon, CloudSun } from 'lucide-react';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-slate-900/10 dark:border-slate-50/[0.06] bg-white/95 dark:bg-slate-900/75">
      <div className="max-w-7xl mx-auto">
        <div className="py-4 px-4 sm:px-6 lg:px-8 border-b border-slate-900/10 lg:border-0 dark:border-slate-300/10">
          <div className="relative flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <CloudSun className="w-8 h-8 text-blue-500" />
              <span>WeatherDash</span>
            </Link>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-amber-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

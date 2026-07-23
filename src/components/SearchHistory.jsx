import { History, X } from 'lucide-react';

const SearchHistory = ({ history, onSelect, onClear }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <History className="w-4 h-4" />
          Recent Searches
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-red-500 transition-colors"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((city, index) => (
          <div
            key={`${city}-${index}`}
            className="flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-1.5 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group cursor-pointer shadow-sm"
            onClick={() => onSelect(city)}
          >
            <span className="text-sm text-slate-700 dark:text-slate-200">{city}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;

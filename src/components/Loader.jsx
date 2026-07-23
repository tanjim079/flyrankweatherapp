import { Loader2 } from 'lucide-react';

const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      <p className="text-slate-600 dark:text-slate-400 font-medium animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default Loader;

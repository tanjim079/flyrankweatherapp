import { AlertTriangle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="flex items-center p-4 mb-4 text-red-800 rounded-lg bg-red-50 dark:bg-slate-800 dark:text-red-400" role="alert">
      <AlertTriangle className="flex-shrink-0 w-5 h-5" />
      <span className="sr-only">Error</span>
      <div className="ms-3 text-sm font-medium">
        {message}
      </div>
    </div>
  );
};

export default ErrorMessage;

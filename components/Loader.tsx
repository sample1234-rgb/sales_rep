
import React from 'react';
import { BotIcon } from './icons';

export const Loader: React.FC = () => (
  <div className="flex items-end gap-3 animate-fade-in">
    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-200 dark:bg-slate-700 rounded-full">
        <BotIcon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
    </div>
    <div className="flex items-center space-x-2 bg-slate-200 dark:bg-slate-700 rounded-full px-4 py-3">
      <span className="w-2.5 h-2.5 bg-slate-500 dark:bg-slate-400 rounded-full animate-pulse-fast"></span>
      <span className="w-2.5 h-2.5 bg-slate-500 dark:bg-slate-400 rounded-full animate-pulse-medium"></span>
      <span className="w-2.5 h-2.5 bg-slate-500 dark:bg-slate-400 rounded-full animate-pulse-slow"></span>
    </div>
  </div>
);

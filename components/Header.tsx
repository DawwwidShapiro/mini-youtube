
import React from 'react';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface HeaderProps {
  currentDate: Date;
  onDateChange: (newDate: Date) => void;
}

const Header: React.FC<HeaderProps> = ({ currentDate, onDateChange }) => {
  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + days);
    onDateChange(newDate);
  };

  return (
    <header className="flex items-center justify-between p-4 bg-white border-b border-slate-200 shadow-sm">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-slate-800">Daily Planner</h1>
        <div className="flex items-center bg-slate-100 rounded-lg p-1">
          <button onClick={() => changeDate(-1)} className="p-2 rounded-md hover:bg-slate-200 transition-colors">
            <ChevronLeftIcon className="h-5 w-5 text-slate-500" />
          </button>
          <span className="font-semibold text-slate-700 px-4 whitespace-nowrap">
            {currentDate.toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
          <button onClick={() => changeDate(1)} className="p-2 rounded-md hover:bg-slate-200 transition-colors">
            <ChevronRightIcon className="h-5 w-5 text-slate-500" />
          </button>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all">
          Today
        </button>
      </div>
    </header>
  );
};

export default Header;

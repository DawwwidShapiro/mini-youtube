
import React from 'react';
import type { Goal } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface GoalItemProps {
  goal: Goal;
  onDelete: (goalId: string) => void;
}

const GoalItem: React.FC<GoalItemProps> = ({ goal, onDelete }) => {
  return (
    <div className="relative p-4 bg-white rounded-lg shadow-sm border-l-4 border-purple-500 group">
       <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-slate-800">{goal.title}</p>
          <p className="text-sm text-slate-500">{goal.description}</p>
        </div>
        <div className="text-sm font-medium text-purple-700 bg-purple-100 px-2 py-1 rounded-full whitespace-nowrap">
          {goal.deadline}
        </div>
      </div>
      <button 
        onClick={() => onDelete(goal.id)}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-100 text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-500 transition-opacity"
        aria-label="Delete goal"
      >
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default GoalItem;

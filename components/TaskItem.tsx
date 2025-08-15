
import React from 'react';
import type { Task } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <div className={`relative p-4 bg-white rounded-lg shadow-sm border-l-4 ${task.completed ? 'border-slate-300' : 'border-blue-500'} transition-all group`}>
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
        <div className="flex-1">
          <p className={`font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {task.title}
          </p>
          <p className={`text-sm ${task.completed ? 'text-slate-400' : 'text-slate-500'}`}>
            {task.description}
          </p>
        </div>
      </div>
       <button 
        onClick={() => onDelete(task.id)}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-100 text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-500 transition-opacity"
        aria-label="Delete task"
      >
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default TaskItem;

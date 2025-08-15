
import React from 'react';
import AddItemForm from './AddItemForm';
import { SparklesIcon } from './icons/SparklesIcon';
import type { ItemType } from '../types';

interface SidebarProps {
  onAddItem: <T extends {title: string, description: string}>(itemType: ItemType, item: Omit<T, 'id'>) => void;
  onGetSuggestion: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onAddItem, onGetSuggestion }) => {
  return (
    <aside className="w-80 bg-white border-r border-slate-200 p-6 flex flex-col space-y-8 overflow-y-auto">
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Add to Plan</h2>
        <AddItemForm onAddItem={onAddItem} />
      </div>
      <div className="border-t border-slate-200 pt-8">
         <h2 className="text-lg font-semibold text-slate-800 mb-4">Productivity AI</h2>
         <button
            onClick={onGetSuggestion}
            className="w-full flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <SparklesIcon className="h-5 w-5 mr-2" />
            Get Suggestion
          </button>
          <p className="text-xs text-slate-500 mt-3 text-center">Let AI suggest a new task based on your current plan.</p>
      </div>
    </aside>
  );
};

export default Sidebar;

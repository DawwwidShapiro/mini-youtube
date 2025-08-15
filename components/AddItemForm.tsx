
import React, { useState } from 'react';
import { ItemType } from '../types';
import { PlusIcon } from './icons/PlusIcon';

interface AddItemFormProps {
  onAddItem: <T extends {title: string, description: string}>(itemType: ItemType, item: Omit<T, 'id'>) => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
  const [itemType, setItemType] = useState<ItemType>(ItemType.Task);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [extraInfo, setExtraInfo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let newItem: { title: string; description: string; time?: string; deadline?: string };
    newItem = { title, description };

    if (itemType === ItemType.Event) {
      newItem.time = extraInfo || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (itemType === ItemType.Goal) {
      newItem.deadline = extraInfo || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString();
    }
    
    onAddItem(itemType, newItem);
    setTitle('');
    setDescription('');
    setExtraInfo('');
  };

  const getExtraInfoLabel = () => {
    switch (itemType) {
      case ItemType.Event: return 'Time (e.g., 10:00 AM)';
      case ItemType.Goal: return 'Deadline (e.g., Friday)';
      default: return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Type</label>
        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value as ItemType)}
          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={ItemType.Task}>Task</option>
          <option value={ItemType.Event}>Event</option>
          <option value={ItemType.Goal}>Goal</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Finish project proposal"
          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., Include Q3 projections"
          rows={3}
          className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {getExtraInfoLabel() && (
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">{getExtraInfoLabel()}</label>
          <input
            type="text"
            value={extraInfo}
            onChange={(e) => setExtraInfo(e.target.value)}
            placeholder={itemType === ItemType.Event ? '10:00 AM' : 'End of week'}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
      <button
        type="submit"
        className="w-full flex items-center justify-center px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
      >
        <PlusIcon className="h-5 w-5 mr-2" />
        Add Item
      </button>
    </form>
  );
};

export default AddItemForm;

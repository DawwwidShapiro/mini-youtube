
import React from 'react';
import type { Event } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface EventItemProps {
  event: Event;
  onDelete: (eventId: string) => void;
}

const EventItem: React.FC<EventItemProps> = ({ event, onDelete }) => {
  return (
    <div className="relative p-4 bg-white rounded-lg shadow-sm border-l-4 border-green-500 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-slate-800">{event.title}</p>
          <p className="text-sm text-slate-500">{event.description}</p>
        </div>
        <div className="text-sm font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full whitespace-nowrap">
          {event.time}
        </div>
      </div>
      <button 
        onClick={() => onDelete(event.id)}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-100 text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-500 transition-opacity"
        aria-label="Delete event"
      >
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default EventItem;

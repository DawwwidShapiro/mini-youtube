
import React, { useState, useEffect } from 'react';
import { getSuggestion } from '../services/geminiService';
import type { Task, Event, Goal } from '../types';
import { LightBulbIcon } from './icons/LightBulbIcon';
import { CheckIcon } from './icons/CheckIcon';
import { XIcon } from './icons/XIcon';

interface SuggestionModalProps {
  tasks: Task[];
  events: Event[];
  goals: Goal[];
  onClose: () => void;
  onAccept: (title: string, description: string) => void;
}

const SuggestionModal: React.FC<SuggestionModalProps> = ({
  tasks,
  events,
  goals,
  onClose,
  onAccept,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [suggestion, setSuggestion] = useState<{ title: string; description: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await getSuggestion(tasks, events, goals);
        setSuggestion(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSuggestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once when the modal opens

  const handleAccept = () => {
    if (suggestion) {
      onAccept(suggestion.title, suggestion.description);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl p-8 m-4 max-w-lg w-full transform transition-all duration-300 scale-95" onClick={e => e.stopPropagation()}>
        <div className="flex items-center mb-4">
          <div className="bg-yellow-100 p-2 rounded-full mr-4">
            <LightBulbIcon className="h-6 w-6 text-yellow-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">AI Suggestion</h2>
        </div>

        {isLoading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto"></div>
            <p className="mt-4 text-slate-600">Thinking...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
            <p className="font-bold">Oops!</p>
            <p>{error}</p>
          </div>
        )}
        
        {suggestion && !isLoading && (
          <div className="space-y-4">
            <p className="text-slate-600">Here's a task suggestion to enhance your productivity:</p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h3 className="font-semibold text-lg text-slate-900">{suggestion.title}</h3>
              <p className="text-slate-600 mt-1">{suggestion.description}</p>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
          >
            <XIcon className="h-5 w-5 inline-block -ml-1 mr-1.5" />
            Close
          </button>
          <button
            onClick={handleAccept}
            disabled={!suggestion || isLoading}
            className="px-6 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            <CheckIcon className="h-5 w-5 inline-block -ml-1 mr-1.5" />
            Add to Tasks
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuggestionModal;

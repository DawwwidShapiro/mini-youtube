
import React, { useState, useCallback } from 'react';
import { Task, Event, Goal, ItemType } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PlannerView from './components/PlannerView';
import SuggestionModal from './components/SuggestionModal';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDateChange = (newDate: Date) => {
    setCurrentDate(newDate);
    // In a real app, you would fetch data for the new date
    setTasks([]);
    setEvents([]);
    setGoals([]);
  };

  const addItem = useCallback(<T extends { id: string; title: string; description: string; }>(
    itemType: ItemType,
    item: Omit<T, 'id'>
  ) => {
    const newItem = { ...item, id: `item-${Date.now()}-${Math.random()}` };

    if (itemType === ItemType.Task) {
      setTasks(prev => [...prev, { ...(newItem as unknown as Omit<Task, 'id'>), completed: false }]);
    } else if (itemType === ItemType.Event) {
      setEvents(prev => [...prev, newItem as unknown as Event]);
    } else if (itemType === ItemType.Goal) {
      setGoals(prev => [...prev, newItem as unknown as Goal]);
    }
  }, []);
  
  const addTaskFromSuggestion = useCallback((title: string, description: string) => {
    const newTask: Omit<Task, 'id' | 'completed'> = { title, description };
    addItem(ItemType.Task, newTask);
  }, [addItem]);

  const toggleTask = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  const deleteItem = (itemType: ItemType, itemId: string) => {
    if (itemType === ItemType.Task) {
      setTasks(prev => prev.filter(item => item.id !== itemId));
    } else if (itemType === ItemType.Event) {
      setEvents(prev => prev.filter(item => item.id !== itemId));
    } else if (itemType === ItemType.Goal) {
      setGoals(prev => prev.filter(item => item.id !== itemId));
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <Sidebar onAddItem={addItem} onGetSuggestion={() => setIsModalOpen(true)} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header currentDate={currentDate} onDateChange={handleDateChange} />
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <PlannerView 
            tasks={tasks} 
            events={events} 
            goals={goals} 
            onToggleTask={toggleTask}
            onDeleteItem={deleteItem}
          />
        </div>
      </main>
      {isModalOpen && (
        <SuggestionModal
          tasks={tasks}
          events={events}
          goals={goals}
          onClose={() => setIsModalOpen(false)}
          onAccept={addTaskFromSuggestion}
        />
      )}
    </div>
  );
};

export default App;

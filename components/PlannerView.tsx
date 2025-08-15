
import React from 'react';
import { Task, Event, Goal, ItemType } from '../types';
import TaskItem from './TaskItem';
import EventItem from './EventItem';
import GoalItem from './GoalItem';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { FlagIcon } from './icons/FlagIcon';

interface PlannerViewProps {
  tasks: Task[];
  events: Event[];
  goals: Goal[];
  onToggleTask: (taskId: string) => void;
  onDeleteItem: (itemType: ItemType, itemId: string) => void;
}

const PlannerView: React.FC<PlannerViewProps> = ({ tasks, events, goals, onToggleTask, onDeleteItem }) => {
  
  const renderEmptyState = (title: string) => (
    <div className="text-center py-10 px-4 bg-slate-100 rounded-lg">
      <p className="text-slate-500">No {title.toLowerCase()} for today.</p>
      <p className="text-sm text-slate-400">Use the sidebar to add some!</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Tasks Section */}
      <section>
        <h2 className="flex items-center text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-500">
          <ClipboardListIcon className="h-6 w-6 mr-3 text-blue-500"/>
          Tasks
        </h2>
        <div className="space-y-3">
          {tasks.length > 0 ? tasks.map(task => (
            <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={(id) => onDeleteItem(ItemType.Task, id)} />
          )) : renderEmptyState("tasks")}
        </div>
      </section>

      {/* Events Section */}
      <section>
        <h2 className="flex items-center text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-green-500">
          <CalendarIcon className="h-6 w-6 mr-3 text-green-500"/>
          Events
        </h2>
        <div className="space-y-3">
          {events.length > 0 ? events.map(event => (
            <EventItem key={event.id} event={event} onDelete={(id) => onDeleteItem(ItemType.Event, id)} />
          )) : renderEmptyState("events")}
        </div>
      </section>

      {/* Goals Section */}
      <section>
        <h2 className="flex items-center text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-purple-500">
          <FlagIcon className="h-6 w-6 mr-3 text-purple-500"/>
          Goals
        </h2>
        <div className="space-y-3">
          {goals.length > 0 ? goals.map(goal => (
            <GoalItem key={goal.id} goal={goal} onDelete={(id) => onDeleteItem(ItemType.Goal, id)} />
          )) : renderEmptyState("goals")}
        </div>
      </section>
    </div>
  );
};

export default PlannerView;

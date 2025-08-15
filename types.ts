
export enum ItemType {
  Task = 'Task',
  Event = 'Event',
  Goal = 'Goal',
}

export interface BaseItem {
  id: string;
  title: string;
  description: string;
}

export interface Task extends BaseItem {
  completed: boolean;
}

export interface Event extends BaseItem {
  time: string;
}

export interface Goal extends BaseItem {
  deadline: string;
}

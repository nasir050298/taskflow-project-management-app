import { create } from 'zustand';
import { Task, Project, TaskStatus, Notification } from '../types';
import { projects as seedProjects, tasks as seedTasks, notifications as seedNotifications } from '../data/mockData';

interface AppState {
  projects: Project[]; tasks: Task[]; notifications: Notification[]; activeProjectId: string; selectedTaskId: string | null; searchOpen: boolean;
  setActiveProject: (id:string)=>void; moveTask: (taskId:string,status:TaskStatus)=>void; selectTask:(id:string|null)=>void;
  updateTask:(id:string, patch:Partial<Task>)=>void; createTask:(task:Task)=>void; deleteTask:(id:string)=>void;
  markNotificationRead:(id:string)=>void; setSearchOpen:(open:boolean)=>void;
}
const load = <T,>(key:string, fallback:T): T => JSON.parse(localStorage.getItem(key) || 'null') || fallback;
const save = (key:string, value:any) => localStorage.setItem(key, JSON.stringify(value));

export const useAppStore = create<AppState>((set,get) => ({
  projects: load('taskflow_projects', seedProjects),
  tasks: load('taskflow_tasks', seedTasks),
  notifications: load('taskflow_notifications', seedNotifications),
  activeProjectId: localStorage.getItem('taskflow_active_project') || 'p1',
  selectedTaskId: null,
  searchOpen: false,
  setActiveProject: (id) => { localStorage.setItem('taskflow_active_project', id); set({activeProjectId:id}); },
  moveTask: (taskId,status) => set((s)=>{ const tasks = s.tasks.map(t=>t.id===taskId ? {...t,status,updatedAt:new Date().toISOString().slice(0,10)} : t); save('taskflow_tasks',tasks); return {tasks}; }),
  selectTask: (id) => set({selectedTaskId:id}),
  updateTask: (id,patch) => set((s)=>{ const tasks = s.tasks.map(t=>t.id===id ? {...t,...patch,updatedAt:new Date().toISOString().slice(0,10)} : t); save('taskflow_tasks',tasks); return {tasks}; }),
  createTask: (task) => set((s)=>{ const tasks=[task,...s.tasks]; save('taskflow_tasks',tasks); return {tasks}; }),
  deleteTask: (id) => set((s)=>{ const tasks=s.tasks.filter(t=>t.id!==id); save('taskflow_tasks',tasks); return {tasks, selectedTaskId: null}; }),
  markNotificationRead: (id) => set((s)=>{ const notifications=s.notifications.map(n=>n.id===id?{...n,isRead:true}:n); save('taskflow_notifications',notifications); return {notifications}; }),
  setSearchOpen: (open) => set({searchOpen:open}),
}));

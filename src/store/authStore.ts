import { create } from 'zustand';
import { User } from '../types';
import { users, demoPassword } from '../data/mockData';

interface AuthState { user: User | null; login: (email:string,password:string)=>Promise<void>; register:(data:any)=>Promise<void>; logout:()=>void; }
export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem('taskflow_user') || 'null'),
  login: async (email,password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found || password !== demoPassword) throw new Error('Invalid demo account. Use demo123 password.');
    localStorage.setItem('taskflow_user', JSON.stringify(found)); set({ user: found });
  },
  register: async (data) => {
    const user: User = { id: `u-${Date.now()}`, name:data.name, email:data.email, role:'member', avatar:data.name.split(' ').map((x:string)=>x[0]).join('').slice(0,2).toUpperCase(), department:'General', status:'online', assignedTaskCount:0 };
    localStorage.setItem('taskflow_user', JSON.stringify(user)); set({ user });
  },
  logout: () => { localStorage.removeItem('taskflow_user'); set({ user: null }); }
}));

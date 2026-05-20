import { create } from 'zustand';

type Theme = 'light' | 'dark';
interface ThemeState { theme: Theme; toggle: () => void; setTheme: (theme: Theme) => void; }
export const useThemeStore = create<ThemeState>((set) => ({
  theme: (localStorage.getItem('taskflow_theme') as Theme) || 'light',
  toggle: () => set((s) => { const next = s.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('taskflow_theme', next); return { theme: next }; }),
  setTheme: (theme) => { localStorage.setItem('taskflow_theme', theme); set({ theme }); },
}));

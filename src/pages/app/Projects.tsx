import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ProjectCard } from '../../components/project/ProjectCard';
import { Button } from '../../components/ui/Button';
import { Header } from './Dashboard';
import { useAppStore } from '../../store/appStore';
export function Projects(){const projects=useAppStore(s=>s.projects); const [filter,setFilter]=useState('All'); const list=projects.filter(p=>filter==='All'||p.status===filter); return <div className="space-y-6"><div className="flex items-start justify-between"><Header title="Projects" desc="Create, edit, archive, and track project progress."/><Button><Plus size={16}/>New Project</Button></div><div className="flex flex-wrap gap-2">{['All','Planning','Active','On Hold','Completed','Archived'].map(f=><button key={f} onClick={()=>setFilter(f)} className={`rounded-xl px-4 py-2 text-sm font-bold ${filter===f?'bg-brand-600 text-white':'bg-white dark:bg-slate-900'}`}>{f}</button>)}</div><div className="grid gap-5 lg:grid-cols-3">{list.map(p=><ProjectCard key={p.id} p={p}/>)}</div></div>}

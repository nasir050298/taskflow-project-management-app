import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import { Project } from '../../types';
import { users } from '../../data/mockData';
import { AvatarGroup } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { niceDate } from '../../utils/date';
export function ProjectCard({p}:{p:Project}){const av=p.members.map(id=>users.find(u=>u.id===id)?.avatar||'?');return <Link to={`/app/projects/${p.id}`}><Card className="p-5 transition hover:-translate-y-1 hover:shadow-glow"><div className="flex items-start justify-between gap-3"><div><h3 className="text-lg font-black">{p.name}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-500">{p.description}</p></div><Badge tone={p.status}>{p.status}</Badge></div><div className="mt-4 flex gap-2"><Badge tone={p.priority}>{p.priority}</Badge>{p.tags.slice(0,2).map(t=><span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{t}</span>)}</div><div className="mt-5"><div className="mb-2 flex justify-between text-xs font-bold"><span>Progress</span><span>{p.progress}%</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 rounded-full bg-brand-600" style={{width:`${p.progress}%`}}/></div></div><div className="mt-5 flex items-center justify-between"><AvatarGroup items={av}/><div className="flex items-center gap-1 text-sm text-slate-500"><CalendarDays size={15}/>{niceDate(p.dueDate)}</div></div></Card></Link>}

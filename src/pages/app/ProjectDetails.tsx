import { useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { AvatarGroup } from '../../components/ui/Avatar';
import { KanbanBoard } from '../../components/kanban/KanbanBoard';
import { projects, users } from '../../data/mockData';
export function ProjectDetails(){const {id}=useParams(); const p=projects.find(x=>x.id===id)||projects[0]; const av=p.members.map(id=>users.find(u=>u.id===id)?.avatar||'?'); return <div className="space-y-6"><Card className="p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-3xl font-black">{p.name}</h1><p className="mt-2 max-w-3xl text-slate-500">{p.description}</p><div className="mt-4 flex flex-wrap gap-2"><Badge tone={p.status}>{p.status}</Badge><Badge tone={p.priority}>{p.priority}</Badge>{p.tags.map(t=><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold dark:bg-slate-800" key={t}>{t}</span>)}</div></div><AvatarGroup items={av}/></div><div className="mt-6 grid gap-4 md:grid-cols-4"><Info k="Client" v={p.client}/><Info k="Budget" v={p.budget}/><Info k="Due Date" v={p.dueDate}/><Info k="Progress" v={`${p.progress}%`}/></div></Card><KanbanBoard/></div>}
function Info({k,v}:any){return <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs font-bold uppercase text-slate-500">{k}</p><p className="font-black">{v}</p></div>}

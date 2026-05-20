import { Plus, SlidersHorizontal } from 'lucide-react';
import { KanbanBoard } from '../../components/kanban/KanbanBoard';
import { Button } from '../../components/ui/Button';
import { Header } from './Dashboard';
export function Board(){return <div className="space-y-6"><div className="flex items-center justify-between"><Header title="Kanban Board" desc="Drag and drop tasks across workflow statuses."/><div className="flex gap-2"><Button variant="secondary"><SlidersHorizontal size={16}/>Filter</Button><Button><Plus size={16}/>New Task</Button></div></div><KanbanBoard/></div>}

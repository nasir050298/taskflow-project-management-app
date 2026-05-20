import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { AppLayout } from './components/layout/AppLayout';
import { Home } from './pages/public/Home';
import { Contact, FAQ, Features, Pricing, Solutions } from './pages/public/StaticPages';
import { ForgotPassword, Login, Register } from './pages/auth/AuthPages';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { Dashboard } from './pages/app/Dashboard';
import { Projects } from './pages/app/Projects';
import { ProjectDetails } from './pages/app/ProjectDetails';
import { Board } from './pages/app/Board';
import { Calendar, Files, Notifications, Reports, Settings, Tasks, Team, Timeline } from './pages/app/MorePages';
import { TaskModal } from './components/task/TaskModal';
import { AdminOverview, AuditLogs, Labels, Members, Roles, Statuses, WorkspaceSettings } from './pages/admin/AdminPages';

export default function App(){return <><TaskModal/><Routes><Route element={<PublicLayout/>}><Route path="/" element={<Home/>}/><Route path="/features" element={<Features/>}/><Route path="/solutions" element={<Solutions/>}/><Route path="/pricing" element={<Pricing/>}/><Route path="/faq" element={<FAQ/>}/><Route path="/contact" element={<Contact/>}/></Route><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route element={<ProtectedRoute/>}><Route path="/app" element={<AppLayout/>}><Route index element={<Dashboard/>}/><Route path="projects" element={<Projects/>}/><Route path="projects/:id" element={<ProjectDetails/>}/><Route path="board" element={<Board/>}/><Route path="calendar" element={<Calendar/>}/><Route path="timeline" element={<Timeline/>}/><Route path="tasks" element={<Tasks/>}/><Route path="team" element={<Team/>}/><Route path="files" element={<Files/>}/><Route path="reports" element={<Reports/>}/><Route path="notifications" element={<Notifications/>}/><Route path="settings" element={<Settings/>}/><Route path="admin" element={<AdminOverview/>}/><Route path="admin/members" element={<Members/>}/><Route path="admin/roles" element={<Roles/>}/><Route path="admin/labels" element={<Labels/>}/><Route path="admin/statuses" element={<Statuses/>}/><Route path="admin/audit-logs" element={<AuditLogs/>}/><Route path="admin/settings" element={<WorkspaceSettings/>}/></Route></Route><Route path="*" element={<Navigate to="/"/>}/></Routes></>}

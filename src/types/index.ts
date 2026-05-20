export type Role = 'owner' | 'manager' | 'member' | 'viewer';
export type ProjectStatus = 'Planning' | 'Active' | 'On Hold' | 'Completed' | 'Archived';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TaskStatus = 'Backlog' | 'To Do' | 'In Progress' | 'Review' | 'Done';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  department: string;
  status: 'online' | 'away' | 'offline' | 'dnd';
  assignedTaskCount: number;
}
export interface Workspace { id: string; name: string; slug: string; logo: string; ownerId: string; }
export interface Project {
  id: string; name: string; description: string; status: ProjectStatus; priority: Priority;
  startDate: string; dueDate: string; progress: number; members: string[]; tags: string[];
  budget: string; client: string; taskIds: string[]; archived?: boolean;
}
export interface ChecklistItem { id: string; text: string; done: boolean; }
export interface Comment { id: string; userId: string; text: string; createdAt: string; }
export interface Attachment { id: string; name: string; type: string; size: string; uploadedBy: string; uploadedAt: string; }
export interface Task {
  id: string; projectId: string; title: string; description: string; status: TaskStatus; priority: Priority;
  assigneeId: string; dueDate: string; labels: string[]; checklist: ChecklistItem[]; comments: Comment[];
  attachments: Attachment[]; timeEstimate: string; timeSpent: string; subtasks: string[]; relatedTaskIds: string[];
  createdAt: string; updatedAt: string;
}
export interface Notification { id: string; type: string; title: string; message: string; isRead: boolean; createdAt: string; link: string; }
export interface Activity { id: string; text: string; createdAt: string; userId: string; }

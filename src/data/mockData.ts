import { Activity, Attachment, Notification, Project, Task, User, Workspace } from '../types';

export const users: User[] = [
  { id: 'u1', name: 'Nasir Uddin', email: 'owner@taskflow.com', role: 'owner', avatar: 'NU', department: 'Leadership', status: 'online', assignedTaskCount: 8 },
  { id: 'u2', name: 'Sarah Ahmed', email: 'manager@taskflow.com', role: 'manager', avatar: 'SA', department: 'Product', status: 'online', assignedTaskCount: 11 },
  { id: 'u3', name: 'Rafi Hasan', email: 'member@taskflow.com', role: 'member', avatar: 'RH', department: 'Engineering', status: 'away', assignedTaskCount: 9 },
  { id: 'u4', name: 'Mina Chowdhury', email: 'designer@taskflow.com', role: 'member', avatar: 'MC', department: 'Design', status: 'online', assignedTaskCount: 6 },
  { id: 'u5', name: 'Alex Kim', email: 'qa@taskflow.com', role: 'member', avatar: 'AK', department: 'QA', status: 'offline', assignedTaskCount: 4 },
  { id: 'u6', name: 'Lina Park', email: 'viewer@taskflow.com', role: 'viewer', avatar: 'LP', department: 'Client', status: 'dnd', assignedTaskCount: 2 },
];

export const demoPassword = 'demo123';
export const workspaces: Workspace[] = [
  { id: 'w1', name: 'Software Team', slug: 'software-team', logo: 'ST', ownerId: 'u1' },
  { id: 'w2', name: 'Design Agency', slug: 'design-agency', logo: 'DA', ownerId: 'u1' },
];

export const projects: Project[] = [
  { id: 'p1', name: 'SaaS Dashboard Redesign', description: 'Modernize the customer-facing SaaS dashboard with better analytics, onboarding, and billing flow.', status: 'Active', priority: 'High', startDate: '2026-05-01', dueDate: '2026-06-15', progress: 68, members: ['u1','u2','u3','u4'], tags: ['SaaS','UI/UX','Analytics'], budget: '$18,000', client: 'Nexora Labs', taskIds: ['t1','t2','t3','t4','t5'] },
  { id: 'p2', name: 'Mobile App Launch Plan', description: 'Prepare mobile app launch assets, QA checklists, release timeline, and landing page.', status: 'Planning', priority: 'Medium', startDate: '2026-05-20', dueDate: '2026-07-10', progress: 32, members: ['u2','u4','u5'], tags: ['Mobile','Launch','Marketing'], budget: '$9,500', client: 'Internal', taskIds: ['t6','t7','t8'] },
  { id: 'p3', name: 'E-commerce Checkout Optimization', description: 'Reduce abandoned carts with checkout UX improvements and analytics tracking.', status: 'Active', priority: 'Critical', startDate: '2026-04-25', dueDate: '2026-05-30', progress: 84, members: ['u1','u3','u5'], tags: ['E-commerce','Conversion','Payment'], budget: '$12,000', client: 'ElectroHub', taskIds: ['t9','t10','t11'] },
  { id: 'p4', name: 'Brand Website Content System', description: 'Build reusable content templates for landing pages and marketing campaigns.', status: 'Completed', priority: 'Low', startDate: '2026-03-01', dueDate: '2026-04-10', progress: 100, members: ['u2','u4'], tags: ['CMS','Brand','Content'], budget: '$6,000', client: 'BrightLayer', taskIds: ['t12'], archived: false },
  { id: 'p5', name: 'Legacy CRM Migration', description: 'Archive old CRM interface and migrate priority workflows into a modern stack.', status: 'Archived', priority: 'Medium', startDate: '2026-01-05', dueDate: '2026-03-30', progress: 100, members: ['u1','u3'], tags: ['Migration','CRM'], budget: '$15,000', client: 'Acme Sales', taskIds: [] , archived: true},
];

const attachments: Attachment[] = [
  { id: 'a1', name: 'wireframe-v2.fig', type: 'Design', size: '8.4 MB', uploadedBy: 'u4', uploadedAt: '2026-05-12' },
  { id: 'a2', name: 'requirements.pdf', type: 'PDF', size: '1.2 MB', uploadedBy: 'u2', uploadedAt: '2026-05-10' },
];

export const tasks: Task[] = [
  { id: 't1', projectId: 'p1', title: 'Create dashboard wireframes', description: 'Prepare responsive wireframes for overview, reports, billing and settings pages.', status: 'Done', priority: 'High', assigneeId: 'u4', dueDate: '2026-05-08', labels: ['Design','Dashboard'], checklist: [{id:'c1',text:'Desktop layout',done:true},{id:'c2',text:'Mobile layout',done:true}], comments: [{id:'cm1',userId:'u2',text:'Great direction. Please keep the cards compact.',createdAt:'2026-05-07'}], attachments, timeEstimate: '10h', timeSpent: '8h', subtasks: ['Navigation IA','Mobile layout'], relatedTaskIds: ['t2'], createdAt: '2026-05-01', updatedAt: '2026-05-08' },
  { id: 't2', projectId: 'p1', title: 'Build reusable chart cards', description: 'Create metric cards and Recharts wrappers for revenue, workload, and productivity.', status: 'In Progress', priority: 'Medium', assigneeId: 'u3', dueDate: '2026-05-24', labels: ['Frontend','Charts'], checklist: [{id:'c3',text:'Line chart',done:true},{id:'c4',text:'Bar chart',done:false},{id:'c5',text:'Empty state',done:false}], comments: [], attachments: [], timeEstimate: '12h', timeSpent: '5h', subtasks: ['Chart tooltip','Responsive states'], relatedTaskIds: [], createdAt: '2026-05-03', updatedAt: '2026-05-15' },
  { id: 't3', projectId: 'p1', title: 'Implement billing settings page', description: 'Build UI for current plan, invoices, payment method placeholder and upgrade flow.', status: 'To Do', priority: 'Medium', assigneeId: 'u2', dueDate: '2026-05-29', labels: ['Billing','Settings'], checklist: [], comments: [], attachments: [], timeEstimate: '7h', timeSpent: '0h', subtasks: [], relatedTaskIds: [], createdAt: '2026-05-04', updatedAt: '2026-05-04' },
  { id: 't4', projectId: 'p1', title: 'QA responsive layout', description: 'Test dashboard on mobile, tablet, laptop and large desktop screens.', status: 'Review', priority: 'High', assigneeId: 'u5', dueDate: '2026-06-02', labels: ['QA','Responsive'], checklist: [{id:'c6',text:'Mobile menu',done:true},{id:'c7',text:'Charts overflow',done:false}], comments: [], attachments: [], timeEstimate: '6h', timeSpent: '3h', subtasks: [], relatedTaskIds: [], createdAt: '2026-05-08', updatedAt: '2026-05-14' },
  { id: 't5', projectId: 'p1', title: 'Prepare release notes', description: 'Create customer-friendly release notes and changelog entries.', status: 'Backlog', priority: 'Low', assigneeId: 'u2', dueDate: '2026-06-12', labels: ['Docs'], checklist: [], comments: [], attachments: [], timeEstimate: '3h', timeSpent: '0h', subtasks: [], relatedTaskIds: [], createdAt: '2026-05-09', updatedAt: '2026-05-09' },
  { id: 't6', projectId: 'p2', title: 'Define app store assets', description: 'List icons, screenshots, descriptions and app store metadata.', status: 'To Do', priority: 'Medium', assigneeId: 'u4', dueDate: '2026-06-05', labels: ['Marketing'], checklist: [], comments: [], attachments: [], timeEstimate: '4h', timeSpent: '0h', subtasks: [], relatedTaskIds: [], createdAt:'2026-05-20',updatedAt:'2026-05-20'},
  { id: 't7', projectId: 'p2', title: 'Create launch calendar', description: 'Plan launch milestones, social posts, email sequence and feedback sessions.', status: 'Backlog', priority: 'High', assigneeId: 'u2', dueDate: '2026-06-10', labels: ['Launch','Calendar'], checklist: [], comments: [], attachments: [], timeEstimate: '5h', timeSpent: '0h', subtasks: [], relatedTaskIds: [], createdAt:'2026-05-20',updatedAt:'2026-05-20'},
  { id: 't8', projectId: 'p2', title: 'Run pre-release QA', description: 'Test onboarding, notification permissions and offline behavior.', status: 'Backlog', priority: 'High', assigneeId: 'u5', dueDate: '2026-06-18', labels: ['QA'], checklist: [], comments: [], attachments: [], timeEstimate: '9h', timeSpent: '0h', subtasks: [], relatedTaskIds: [], createdAt:'2026-05-20',updatedAt:'2026-05-20'},
  { id: 't9', projectId: 'p3', title: 'Audit checkout steps', description: 'Review analytics and identify highest friction fields.', status: 'Done', priority: 'Critical', assigneeId: 'u1', dueDate: '2026-05-08', labels: ['Research'], checklist: [], comments: [], attachments: [], timeEstimate: '4h', timeSpent: '4h', subtasks: [], relatedTaskIds: [], createdAt:'2026-04-25',updatedAt:'2026-05-08'},
  { id: 't10', projectId: 'p3', title: 'Build one-page checkout UI', description: 'Create streamlined checkout with delivery, payment and summary panels.', status: 'In Progress', priority: 'Critical', assigneeId: 'u3', dueDate: '2026-05-24', labels: ['Frontend','Checkout'], checklist: [{id:'c8',text:'Delivery form',done:true},{id:'c9',text:'Payment panel',done:true},{id:'c10',text:'Order summary',done:false}], comments: [], attachments: [], timeEstimate: '14h', timeSpent: '10h', subtasks: [], relatedTaskIds: [], createdAt:'2026-05-01',updatedAt:'2026-05-18'},
  { id: 't11', projectId: 'p3', title: 'Add abandoned cart events', description: 'Define tracking events for checkout funnel.', status: 'Review', priority: 'High', assigneeId: 'u5', dueDate: '2026-05-27', labels: ['Analytics'], checklist: [], comments: [], attachments: [], timeEstimate: '5h', timeSpent: '4h', subtasks: [], relatedTaskIds: [], createdAt:'2026-05-04',updatedAt:'2026-05-18'},
  { id: 't12', projectId: 'p4', title: 'Build template library', description: 'Reusable sections for hero, features, stats and CTA.', status: 'Done', priority: 'Low', assigneeId: 'u4', dueDate: '2026-04-01', labels: ['Components'], checklist: [], comments: [], attachments: [], timeEstimate: '20h', timeSpent: '20h', subtasks: [], relatedTaskIds: [], createdAt:'2026-03-01',updatedAt:'2026-04-01'},
];

export const notifications: Notification[] = [
  { id:'n1', type:'Task assigned', title:'New assignment', message:'You were assigned to Build reusable chart cards.', isRead:false, createdAt:'2026-05-19 09:15', link:'/app/board' },
  { id:'n2', type:'Due reminder', title:'Deadline approaching', message:'QA responsive layout is due soon.', isRead:false, createdAt:'2026-05-19 11:30', link:'/app/calendar' },
  { id:'n3', type:'Mention', title:'Mentioned in comment', message:'Sarah mentioned you in checkout optimization.', isRead:true, createdAt:'2026-05-18 16:45', link:'/app/tasks' },
];

export const activities: Activity[] = [
  { id:'ac1', text:'Rafi moved “Build one-page checkout UI” to In Progress', createdAt:'10 min ago', userId:'u3' },
  { id:'ac2', text:'Mina uploaded wireframe-v2.fig', createdAt:'1 hour ago', userId:'u4' },
  { id:'ac3', text:'Sarah updated the due date for Launch Calendar', createdAt:'3 hours ago', userId:'u2' },
  { id:'ac4', text:'Alex completed responsive QA checklist item', createdAt:'Yesterday', userId:'u5' },
];

export const files = [
  { id:'f1', name:'requirements.pdf', type:'PDF', size:'1.2 MB', uploadedBy:'Sarah Ahmed', uploadedAt:'2026-05-10', project:'SaaS Dashboard Redesign' },
  { id:'f2', name:'wireframe-v2.fig', type:'Design', size:'8.4 MB', uploadedBy:'Mina Chowdhury', uploadedAt:'2026-05-12', project:'SaaS Dashboard Redesign' },
  { id:'f3', name:'checkout-events.csv', type:'CSV', size:'420 KB', uploadedBy:'Alex Kim', uploadedAt:'2026-05-16', project:'E-commerce Checkout Optimization' },
  { id:'f4', name:'release-plan.docx', type:'DOCX', size:'760 KB', uploadedBy:'Sarah Ahmed', uploadedAt:'2026-05-18', project:'Mobile App Launch Plan' },
];

export const chartData = [
  { name:'Mon', completed: 8, created: 12 }, { name:'Tue', completed: 13, created: 9 }, { name:'Wed', completed: 10, created: 15 },
  { name:'Thu', completed: 17, created: 11 }, { name:'Fri', completed: 22, created: 16 }, { name:'Sat', completed: 7, created: 5 }, { name:'Sun', completed: 11, created: 6 },
];

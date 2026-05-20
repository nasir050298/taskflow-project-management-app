# TaskFlow Pro — Project Management & Task Collaboration Platform

TaskFlow Pro is a professional frontend-focused project management and task collaboration platform inspired by Trello, Asana, and ClickUp. It includes public SaaS landing pages, authentication UI, workspace/project management, Kanban board, drag-and-drop tasks, task details modal, calendar, timeline/Gantt-style view, team management, files, reports, notifications, search, settings, and owner/admin workspace tools.

## Demo Accounts

- Owner: `owner@taskflow.com` / `demo123`
- Manager: `manager@taskflow.com` / `demo123`
- Member: `member@taskflow.com` / `demo123`

This is a frontend-focused portfolio project. It uses mock data and localStorage persistence for demo usage.

---

## Features

### Public Website

- Home page
- Features page
- Solutions page
- Pricing page
- FAQ page
- Contact page
- Login, Register, Forgot Password UI
- Professional SaaS landing sections

### Authentication

- Demo login system
- Register UI
- Forgot password UI
- Protected routes
- Role-based user data
- Logout
- LocalStorage session persistence

### Workspace & Project Management

- Workspace-style dashboard layout
- Project cards with status, priority, progress, due date, members, tags, budget, and client
- All projects page
- Project details page
- Archived project support
- Recent activity timeline

### Kanban & Task Management

- Kanban board with workflow columns
- Drag-and-drop task cards using dnd-kit
- Task statuses: Backlog, To Do, In Progress, Review, Done
- Task details modal
- Priority badges
- Assignee avatars
- Due dates
- Labels
- Checklist
- Comments
- Attachments
- Time estimate and time spent
- Subtask and related task placeholders

### Calendar & Timeline

- Monthly calendar view with task due dates
- Upcoming deadline style UI
- Timeline/Gantt-style project progress bars
- Project phases: Planning, Design, Development, Testing, Launch

### Team Management

- Team member list
- Role badges
- Department labels
- Online/away/offline status
- Workload indicators
- Invite member UI placeholder

### Files & Attachments

- File list
- File type badge
- File size
- Uploaded by/date
- Download button placeholder
- Upload button placeholder

### Reports & Analytics

- Weekly task completion chart
- Task status breakdown chart
- Team workload chart
- Export CSV/PDF placeholder buttons
- Productivity and project reporting UI

### Notifications & Search

- Notification drawer
- Notification page
- Unread badge state
- Mark as read
- Global search modal for projects, tasks, members, and files
- Ctrl+K-style search UI

### Settings

- Profile settings UI
- Workspace settings UI
- Notification preferences placeholder
- Language/default workspace placeholders
- Danger zone UI

### Admin / Owner Panel

- Admin overview analytics
- Members management
- Roles and permissions
- Labels management
- Task status management
- Audit logs
- Workspace settings

---

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- dnd-kit
- React Hook Form
- Zod
- Framer Motion
- Recharts
- Lucide React
- React Hot Toast
- date-fns

---

## Installation

```bash
npm install
npm run dev
```

Local URL usually:

```text
http://localhost:5173
```

---

## Build

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Folder Structure

```text
src/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── landing/
│   ├── project/
│   ├── kanban/
│   ├── task/
│   ├── team/
│   ├── charts/
│   └── modals/
├── data/
├── hooks/
├── pages/
│   ├── public/
│   ├── auth/
│   ├── app/
│   └── admin/
├── routes/
├── store/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

---

## Screenshots

### Homepage

![Homepage](./screenshots/homepage.png)

### Login

![Login](./screenshots/login.png)

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### Projects

![Projects](./screenshots/projects.png)

### Kanban Board

![Kanban Board](./screenshots/kanban-board.png)

### Task Details Modal

![Task Details Modal](./screenshots/task-details.png)

### Calendar

![Calendar](./screenshots/calendar.png)

### Timeline

![Timeline](./screenshots/timeline.png)

### Team

![Team](./screenshots/team.png)

### Reports

![Reports](./screenshots/reports.png)

### Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

### Mobile View

![Mobile View](./screenshots/mobile-view.png)

### Tablet View

![Tablet View](./screenshots/tablet-view.png)

> If your screenshot filenames are different, update the paths above to match your actual files.

---

## Future Improvements

- Real backend with Node.js/Express
- MongoDB/PostgreSQL database
- JWT authentication
- Real-time updates with Socket.IO
- File upload with Cloudinary/S3
- Project comments and mentions
- Email/task reminder notifications
- Advanced Gantt chart dependencies
- Team workspace billing
- PDF/CSV report export

---

## Author

**Nasir Uddin Khan**

GitHub: [nasir050298](https://github.com/nasir050298)

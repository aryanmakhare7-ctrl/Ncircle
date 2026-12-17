import {
  FolderKanban,
  CheckSquare,
  Users,
  Clock,
  TrendingUp,
  AlertTriangle,
  MoreHorizontal
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import './Dashboard.css';

// Mock data - in real app this would come from API
const stats = [
  { name: 'Total Projects', value: '12', change: '+2 this month', icon: FolderKanban, color: '#2563eb', bg: '#eff6ff' },
  { name: 'Active Tasks', value: '48', change: '+5 this week', icon: CheckSquare, color: '#16a34a', bg: '#f0fdf4' },
  { name: 'Team Members', value: '8', change: 'No change', icon: Users, color: '#7c3aed', bg: '#faf5ff' },
  { name: 'Overdue Tasks', value: '3', change: 'Needs attention', icon: AlertTriangle, color: '#dc2626', bg: '#fef2f2' },
];

const recentProjects = [
  { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 65, members: 4, dueDate: '2025-02-15', color: '#2563eb' },
  { id: 2, name: 'Mobile App v2.0', status: 'Planning', progress: 15, members: 3, dueDate: '2025-03-01', color: '#7c3aed' },
  { id: 3, name: 'API Integration', status: 'Review', progress: 90, members: 2, dueDate: '2025-01-28', color: '#16a34a' },
  { id: 4, name: 'Dashboard Analytics', status: 'In Progress', progress: 40, members: 3, dueDate: '2025-02-20', color: '#f59e0b' },
];

const recentTasks = [
  { id: 1, title: 'Design new landing page', project: 'Website Redesign', assignee: 'Sarah Chen', status: 'In Progress', priority: 'High', dueDate: '2025-01-25' },
  { id: 2, title: 'Setup CI/CD pipeline', project: 'API Integration', assignee: 'Mike Johnson', status: 'Review', priority: 'High', dueDate: '2025-01-27' },
  { id: 3, title: 'Write unit tests for auth', project: 'Mobile App v2.0', assignee: 'Alex Kim', status: 'Todo', priority: 'Medium', dueDate: '2025-02-01' },
  { id: 4, title: 'Update documentation', project: 'Dashboard Analytics', assignee: 'Emma Wilson', status: 'Todo', priority: 'Low', dueDate: '2025-02-05' },
  { id: 5, title: 'Fix mobile responsiveness', project: 'Website Redesign', assignee: 'Sarah Chen', status: 'In Progress', priority: 'High', dueDate: '2025-01-24' },
];

const statusColors = {
  'Todo': { bg: '#f3f4f6', text: '#6b7280' },
  'In Progress': { bg: '#eff6ff', text: '#2563eb' },
  'Review': { bg: '#faf5ff', text: '#7c3aed' },
  'Done': { bg: '#f0fdf4', text: '#16a34a' },
};

const priorityColors = {
  'High': { bg: '#fef2f2', text: '#dc2626' },
  'Medium': { bg: '#fffbeb', text: '#f59e0b' },
  'Low': { bg: '#f0fdf4', text: '#16a34a' },
};

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* Stats Grid */}
      <section className="stats-section" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="section-title">Overview</h2>
        <div className="stats-grid" role="list">
          {stats.map((stat) => (
            <article key={stat.name} className="stat-card" role="listitem">
              <div className="stat-icon" style={{ backgroundColor: stat.bg }}>
                <stat.icon size={24} style={{ color: stat.color }} />
              </div>
              <div className="stat-content">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.name}</p>
                <p className="stat-change">{stat.change}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="dashboard-grid">
        {/* Recent Projects */}
        <section className="card-section" aria-labelledby="projects-heading">
          <div className="section-header">
            <h2 id="projects-heading" className="section-title">Recent Projects</h2>
            <a href="/projects" className="view-all">View all</a>
          </div>
          <div className="projects-list" role="list">
            {recentProjects.map((project) => (
              <article key={project.id} className="project-card" role="listitem">
                <div className="project-header">
                  <div className="project-color" style={{ backgroundColor: project.color }} />
                  <div className="project-info">
                    <h3 className="project-name">{project.name}</h3>
                    <span className={`status-badge status-${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="project-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${project.progress}%`, backgroundColor: project.color }}
                    />
                  </div>
                  <span className="progress-text">{project.progress}% complete</span>
                </div>
                <div className="project-meta">
                  <div className="meta-item">
                    <Users size={14} />
                    <span>{project.members} members</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>Due {formatDistanceToNow(new Date(project.dueDate), { addSuffix: true })}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Recent Tasks */}
        <section className="card-section" aria-labelledby="tasks-heading">
          <div className="section-header">
            <h2 id="tasks-heading" className="section-title">Recent Tasks</h2>
            <a href="/tasks" className="view-all">View all</a>
          </div>
          <div className="tasks-table" role="table">
            <div className="table-header" role="row">
              <div className="table-cell" role="columnheader">Task</div>
              <div className="table-cell" role="columnheader">Project</div>
              <div className="table-cell" role="columnheader">Assignee</div>
              <div className="table-cell" role="columnheader">Status</div>
              <div className="table-cell" role="columnheader">Priority</div>
              <div className="table-cell" role="columnheader">Due Date</div>
              <div className="table-cell actions-col" role="columnheader"><MoreHorizontal size={16} /></div>
            </div>
            <div className="table-body" role="rowgroup">
              {recentTasks.map((task) => (
                <div key={task.id} className="table-row" role="row">
                  <div className="table-cell task-title" role="cell">
                    <span className="task-name">{task.title}</span>
                  </div>
                  <div className="table-cell" role="cell">{task.project}</div>
                  <div className="table-cell" role="cell">{task.assignee}</div>
                  <div className="table-cell" role="cell">
                    <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="table-cell" role="cell">
                    <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="table-cell" role="cell">
                    <time dateTime={task.dueDate}>
                      {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
                    </time>
                  </div>
                  <div className="table-cell actions-col" role="cell">
                    <button className="action-btn" aria-label="More options">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
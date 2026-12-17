import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  Grid,
  List,
  MoreVertical,
  Edit,
  Trash2,
  Calendar,
  Flag,
  User,
  ChevronDown,
  Check,
  ArrowUpDown,
  ArrowLeftRight
} from 'lucide-react';
import { format } from 'date-fns';
import './Tasks.css';

// Mock data
const mockTasks = [
  {
    id: 1,
    title: 'Design new landing page',
    description: 'Create modern landing page with hero section, features, and testimonials',
    project: 'Website Redesign',
    projectColor: '#2563eb',
    assignee: { name: 'Sarah Chen', avatar: 'SC', color: '#2563eb' },
    status: 'In Progress',
    priority: 'High',
    dueDate: '2025-01-25',
    tags: ['Design', 'Frontend'],
    estimatedHours: 16,
    loggedHours: 8,
  },
  {
    id: 2,
    title: 'Setup CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment',
    project: 'API Integration',
    projectColor: '#16a34a',
    assignee: { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
    status: 'Review',
    priority: 'High',
    dueDate: '2025-01-27',
    tags: ['DevOps', 'Backend'],
    estimatedHours: 12,
    loggedHours: 10,
  },
  {
    id: 3,
    title: 'Write unit tests for auth module',
    description: 'Increase test coverage for authentication to 90%+',
    project: 'Mobile App v2.0',
    projectColor: '#7c3aed',
    assignee: { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
    status: 'Todo',
    priority: 'Medium',
    dueDate: '2025-02-01',
    tags: ['Testing', 'Backend'],
    estimatedHours: 8,
    loggedHours: 0,
  },
  {
    id: 4,
    title: 'Update API documentation',
    description: 'Document new endpoints for payment integration',
    project: 'Dashboard Analytics',
    projectColor: '#f59e0b',
    assignee: { name: 'Emma Wilson', avatar: 'EW', color: '#f59e0b' },
    status: 'Todo',
    priority: 'Low',
    dueDate: '2025-02-05',
    tags: ['Documentation'],
    estimatedHours: 6,
    loggedHours: 0,
  },
  {
    id: 5,
    title: 'Fix mobile responsiveness issues',
    description: 'Address layout breaks on screens < 480px',
    project: 'Website Redesign',
    projectColor: '#2563eb',
    assignee: { name: 'Sarah Chen', avatar: 'SC', color: '#2563eb' },
    status: 'In Progress',
    priority: 'High',
    dueDate: '2025-01-24',
    tags: ['Frontend', 'Bug'],
    estimatedHours: 4,
    loggedHours: 2,
  },
  {
    id: 6,
    title: 'Implement dark mode toggle',
    description: 'Add user preference for dark/light theme',
    project: 'Mobile App v2.0',
    projectColor: '#7c3aed',
    assignee: { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
    status: 'Done',
    priority: 'Medium',
    dueDate: '2025-01-20',
    tags: ['Frontend', 'UI'],
    estimatedHours: 10,
    loggedHours: 9,
  },
  {
    id: 7,
    title: 'Database migration for new schema',
    description: 'Migrate user tables to support new profile fields',
    project: 'API Integration',
    projectColor: '#16a34a',
    assignee: { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
    status: 'In Progress',
    priority: 'High',
    dueDate: '2025-01-26',
    tags: ['Backend', 'Database'],
    estimatedHours: 14,
    loggedHours: 6,
  },
  {
    id: 8,
    title: 'Create onboarding flow',
    description: 'Design and implement new user onboarding experience',
    project: 'Dashboard Analytics',
    projectColor: '#f59e0b',
    assignee: { name: 'Emma Wilson', avatar: 'EW', color: '#f59e0b' },
    status: 'Planning',
    priority: 'Medium',
    dueDate: '2025-02-10',
    tags: ['Design', 'Frontend'],
    estimatedHours: 20,
    loggedHours: 0,
  },
];

const statusOptions = ['All', 'Todo', 'Planning', 'In Progress', 'Review', 'Done'];
const priorityOptions = ['All', 'High', 'Medium', 'Low'];
const projectOptions = ['All', 'Website Redesign', 'Mobile App v2.0', 'API Integration', 'Dashboard Analytics', 'Security Audit'];
const viewOptions = ['board', 'list'];

const statusColors = {
  'Todo': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
  'Planning': { bg: '#faf5ff', text: '#7c3aed', border: '#e9d5ff' },
  'In Progress': { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
  'Review': { bg: '#fffbeb', text: '#f59e0b', border: '#fde68a' },
  'Done': { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  'All': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
};

const priorityColors = {
  'High': { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' },
  'Medium': { bg: '#fffbeb', text: '#f59e0b', border: '#fde68a' },
  'Low': { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  'All': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
};

const statusOrder = { 'Todo': 0, 'Planning': 1, 'In Progress': 2, 'Review': 3, 'Done': 4 };

export default function Tasks() {
  const [view, setView] = useState('board');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('priority');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    return mockTasks.filter(task => {
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      const matchesProject = projectFilter === 'All' || task.project === projectFilter;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.project.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesPriority && matchesProject && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { High: 0, Medium: 1, Low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (sortBy === 'status') {
        return statusOrder[a.status] - statusOrder[b.status];
      }
      return 0;
    });
  }, [statusFilter, priorityFilter, projectFilter, searchQuery, sortBy]);

  const tasksByStatus = useMemo(() => {
    const grouped = {};
    statusOptions.slice(1).forEach(status => {
      grouped[status] = filteredTasks.filter(t => t.status === status);
    });
    return grouped;
  }, [filteredTasks]);

  const getStatusColor = (status) => statusColors[status] || statusColors['All'];
  const getPriorityColor = (priority) => priorityColors[priority] || priorityColors['All'];

  const isOverdue = (date, status) => new Date(date) < new Date() && status !== 'Done';

  return (
    <div className="tasks-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Tasks</h1>
          <p className="page-subtitle">Track and manage all your tasks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        <div className="toolbar-center">
          <div className="filter-group">
            <Filter size={18} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by status"
            >
              {statusOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <Flag size={18} />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by priority"
            >
              {priorityOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <FolderKanban size={18} />
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by project"
            >
              {projectOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="toolbar-right">
          <div className="sort-dropdown">
            <ArrowUpDown size={18} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
              aria-label="Sort by"
            >
              <option value="priority">Priority</option>
              <option value="dueDate">Due Date</option>
              <option value="status">Status</option>
            </select>
          </div>
          <div className="view-toggle" role="group" aria-label="View options">
            {viewOptions.map(v => (
              <button
                key={v}
                className={`view-btn ${view === v ? 'active' : ''}`}
                onClick={() => setView(v)}
                aria-label={v === 'board' ? 'Board view' : 'List view'}
                aria-pressed={view === v}
              >
                {v === 'board' ? <Grid size={18} /> : <List size={18} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Board View */}
      {view === 'board' && (
        <div className="board-view" role="list" aria-label="Tasks board">
          {statusOptions.slice(1).map(status => {
            const tasks = tasksByStatus[status];
            const color = getStatusColor(status);
            return (
              <div key={status} className="board-column">
                <div className="column-header" style={{ borderTopColor: color.text }}>
                  <div className="column-title-row">
                    <h3 className="column-title">{status}</h3>
                    <span className="task-count" style={{ backgroundColor: color.bg, color: color.text }}>
                      {tasks.length}
                    </span>
                  </div>
                </div>
                <div className="column-content" role="list">
                  {tasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      statusColor={getStatusColor(task.status)}
                      priorityColor={getPriorityColor(task.priority)}
                      isOverdue={isOverdue(task.dueDate, task.status)}
                      onEdit={() => setEditingTask(task)}
                      onDelete={() => {}}
                    />
                  ))}
                  {tasks.length === 0 && (
                    <div className="empty-column">No tasks</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="list-view">
          <div className="projects-table-container">
            <table className="projects-table" role="table">
              <thead>
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">Project</th>
                  <th scope="col">Assignee</th>
                  <th scope="col">Status</th>
                  <th scope="col">Priority</th>
                  <th scope="col">Due Date</th>
                  <th scope="col">Progress</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map(task => {
                  const statusColor = getStatusColor(task.status);
                  const priorityColor = getPriorityColor(task.priority);
                  const overdue = isOverdue(task.dueDate, task.status);
                  const progress = task.estimatedHours > 0
                    ? Math.round((task.loggedHours / task.estimatedHours) * 100)
                    : 0;
                  return (
                    <tr key={task.id}>
                      <td>
                        <div className="table-task">
                          <div className="project-color-dot" style={{ backgroundColor: task.projectColor }} />
                          <div>
                            <span className="table-task-name">{task.title}</span>
                            <span className="table-task-desc">{task.description}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="project-tag" style={{ backgroundColor: task.projectColor + '20', color: task.projectColor }}>
                          {task.project}
                        </span>
                      </td>
                      <td>
                        <div className="assignee-cell">
                          <div className="member-avatar" style={{ backgroundColor: task.assignee.color }}>
                            {task.assignee.avatar}
                          </div>
                          <span>{task.assignee.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text, borderColor: statusColor.border }}>
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <span className="priority-badge" style={{ backgroundColor: priorityColor.bg, color: priorityColor.text, borderColor: priorityColor.border }}>
                          {task.priority}
                        </span>
                      </td>
                      <td>
                        <time className={overdue ? 'overdue' : ''} dateTime={task.dueDate}>
                          {format(new Date(task.dueDate), 'MMM d, yyyy')}
                        </time>
                      </td>
                      <td>
                        <div className="table-progress">
                          <div className="progress-bar-sm">
                            <div
                              className="progress-fill"
                              style={{ width: `${progress}%`, backgroundColor: task.projectColor }}
                            />
                          </div>
                          <span>{progress}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="action-btn" onClick={() => setEditingTask(task)} aria-label="Edit">
                            <Edit size={16} />
                          </button>
                          <button className="action-btn danger" onClick={() => {}} aria-label="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredTasks.length === 0 && view === 'list' && (
        <div className="empty-state">
          <CheckSquare size={64} />
          <h3>No tasks found</h3>
          <p>Try adjusting your filters or create a new task</p>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            <Plus size={18} />
            Create Task
          </button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(showCreateModal || editingTask) && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setShowCreateModal(false);
            setEditingTask(null);
          }}
          onSave={() => {
            setShowCreateModal(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}

// Task Card Component
function TaskCard({ task, statusColor, priorityColor, isOverdue, onEdit, onDelete }) {
  const progress = task.estimatedHours > 0
    ? Math.round((task.loggedHours / task.estimatedHours) * 100)
    : 0;

  return (
    <article className="task-card" role="listitem">
      <div className="task-header">
        <div className="task-project" style={{ backgroundColor: task.projectColor + '20', color: task.projectColor }}>
          {task.project}
        </div>
        <div className="task-actions">
          <button className="action-btn" onClick={onEdit} aria-label="Edit task">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <div className="meta-row">
          <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text, borderColor: statusColor.border }}>
            {task.status}
          </span>
          <span className="priority-badge" style={{ backgroundColor: priorityColor.bg, color: priorityColor.text, borderColor: priorityColor.border }}>
            {task.priority}
          </span>
        </div>

        <div className="meta-row">
          <div className="progress-mini">
            <div className="progress-bar-mini">
              <div
                className="progress-fill"
                style={{ width: `${progress}%`, backgroundColor: task.projectColor }}
              />
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        </div>

        <div className="meta-row assignee-row">
          <div className="member-avatar sm" style={{ backgroundColor: task.assignee.color }}>
            {task.assignee.avatar}
          </div>
          <span className="assignee-name">{task.assignee.name}</span>
          {isOverdue && (
            <span className="overdue-badge">Overdue</span>
          )}
        </div>

        <div className="meta-row due-date">
          <Calendar size={12} />
          <time className={isOverdue ? 'overdue' : ''} dateTime={task.dueDate}>
            {format(new Date(task.dueDate), 'MMM d')}
          </time>
        </div>

        {task.tags.length > 0 && (
          <div className="meta-row tags">
            {task.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

// Task Modal Component
function TaskModal({ task, onClose, onSave }) {
  const isEditing = !!task;
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    project: task?.project || 'Website Redesign',
    status: task?.status || 'Todo',
    priority: task?.priority || 'Medium',
    assignee: task?.assignee?.name || 'Sarah Chen',
    dueDate: task?.dueDate || '',
    estimatedHours: task?.estimatedHours || 0,
    tags: task?.tags?.join(', ') || '',
  });

  const projects = ['Website Redesign', 'Mobile App v2.0', 'API Integration', 'Dashboard Analytics', 'Security Audit'];
  const assignees = ['Sarah Chen', 'Mike Johnson', 'Alex Kim', 'Emma Wilson'];
  const statuses = ['Todo', 'Planning', 'In Progress', 'Review', 'Done'];
  const priorities = ['High', 'Medium', 'Low'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">{isEditing ? 'Edit Task' : 'Create New Task'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="title">Task Title *</label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
              placeholder="Enter task title"
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              placeholder="Describe the task..."
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="project">Project</label>
              <select
                id="project"
                value={formData.project}
                onChange={(e) => setFormData({...formData, project: e.target.value})}
              >
                {projects.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="assignee">Assignee</label>
              <select
                id="assignee"
                value={formData.assignee}
                onChange={(e) => setFormData({...formData, assignee: e.target.value})}
              >
                {assignees.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
              >
                {priorities.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate">Due Date *</label>
              <input
                type="date"
                id="dueDate"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="estimatedHours">Estimated Hours</label>
              <input
                type="number"
                id="estimatedHours"
                value={formData.estimatedHours}
                onChange={(e) => setFormData({...formData, estimatedHours: parseInt(e.target.value) || 0})}
                min="0"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="tags">Tags (comma separated)</label>
            <input
              type="text"
              id="tags"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              placeholder="design, frontend, bug"
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Import missing icons
import { FolderKanban, X, MoreVertical } from 'lucide-react';
import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Grid,
  List,
  MoreVertical,
  Edit,
  Trash2,
  Users,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { format } from 'date-fns';
import './Projects.css';

// Mock data
const mockProjects = [
  {
    id: 1,
    name: 'Website Redesign',
    description: 'Complete overhaul of company website with modern design',
    status: 'In Progress',
    progress: 65,
    startDate: '2025-01-01',
    dueDate: '2025-02-15',
    members: [
      { name: 'Sarah Chen', avatar: 'SC', color: '#2563eb' },
      { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
      { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
      { name: 'Emma Wilson', avatar: 'EW', color: '#f59e0b' },
    ],
    tasks: { total: 24, completed: 16 },
    color: '#2563eb',
  },
  {
    id: 2,
    name: 'Mobile App v2.0',
    description: 'Next version of mobile application with new features',
    status: 'Planning',
    progress: 15,
    startDate: '2025-01-15',
    dueDate: '2025-03-01',
    members: [
      { name: 'Sarah Chen', avatar: 'SC', color: '#2563eb' },
      { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
      { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
    ],
    tasks: { total: 18, completed: 3 },
    color: '#7c3aed',
  },
  {
    id: 3,
    name: 'API Integration',
    description: 'Integrate third-party payment and analytics APIs',
    status: 'Review',
    progress: 90,
    startDate: '2024-12-01',
    dueDate: '2025-01-28',
    members: [
      { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
      { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
    ],
    tasks: { total: 12, completed: 11 },
    color: '#16a34a',
  },
  {
    id: 4,
    name: 'Dashboard Analytics',
    description: 'Build real-time analytics dashboard for clients',
    status: 'In Progress',
    progress: 40,
    startDate: '2025-01-10',
    dueDate: '2025-02-20',
    members: [
      { name: 'Emma Wilson', avatar: 'EW', color: '#f59e0b' },
      { name: 'Alex Kim', avatar: 'AK', color: '#7c3aed' },
      { name: 'Sarah Chen', avatar: 'SC', color: '#2563eb' },
    ],
    tasks: { total: 20, completed: 8 },
    color: '#f59e0b',
  },
  {
    id: 5,
    name: 'Security Audit',
    description: 'Comprehensive security review and penetration testing',
    status: 'Todo',
    progress: 0,
    startDate: '2025-02-01',
    dueDate: '2025-02-28',
    members: [
      { name: 'Mike Johnson', avatar: 'MJ', color: '#16a34a' },
    ],
    tasks: { total: 8, completed: 0 },
    color: '#dc2626',
  },
  {
    id: 6,
    name: 'Documentation Update',
    description: 'Update all API docs and user guides',
    status: 'Done',
    progress: 100,
    startDate: '2024-12-15',
    dueDate: '2025-01-15',
    members: [
      { name: 'Emma Wilson', avatar: 'EW', color: '#f59e0b' },
    ],
    tasks: { total: 10, completed: 10 },
    color: '#6b7280',
  },
];

const statusOptions = ['All', 'Todo', 'Planning', 'In Progress', 'Review', 'Done'];
const viewOptions = ['grid', 'list'];

const statusColors = {
  'Todo': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
  'Planning': { bg: '#faf5ff', text: '#7c3aed', border: '#e9d5ff' },
  'In Progress': { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
  'Review': { bg: '#fffbeb', text: '#f59e0b', border: '#fde68a' },
  'Done': { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
  'All': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
};

export default function Projects() {
  const [view, setView] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const filteredProjects = mockProjects.filter(project => {
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status) => statusColors[status] || statusColors['All'];

  return (
    <div className="projects-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Projects</h1>
          <p className="page-subtitle">Manage and track all your projects</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-dropdown">
            <Filter size={18} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              {statusOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="toolbar-right">
          <div className="view-toggle" role="group" aria-label="View options">
            {viewOptions.map(v => (
              <button
                key={v}
                className={`view-btn ${view === v ? 'active' : ''}`}
                onClick={() => setView(v)}
                aria-label={v === 'grid' ? 'Grid view' : 'List view'}
                aria-pressed={view === v}
              >
                {v === 'grid' ? <Grid size={18} /> : <List size={18} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid/List */}
      <div className={`projects-container ${view}`} role="list" aria-label="Projects">
        {view === 'grid' ? (
          filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={() => setEditingProject(project)}
              onDelete={() => {}}
              statusColor={getStatusColor(project.status)}
            />
          ))
        ) : (
          <ProjectTable
            projects={filteredProjects}
            onEdit={setEditingProject}
            onDelete={() => {}}
            getStatusColor={getStatusColor}
          />
        )}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <FolderKanban size={64} />
          <h3>No projects found</h3>
          <p>Try adjusting your filters or create a new project</p>
          <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
            <Plus size={18} />
            Create Project
          </button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(showCreateModal || editingProject) && (
        <ProjectModal
          project={editingProject}
          onClose={() => {
            setShowCreateModal(false);
            setEditingProject(null);
          }}
          onSave={() => {
            setShowCreateModal(false);
            setEditingProject(null);
          }}
        />
      )}
    </div>
  );
}

// Project Card Component
function ProjectCard({ project, onEdit, onDelete, statusColor }) {
  const isOverdue = new Date(project.dueDate) < new Date() && project.status !== 'Done';

  return (
    <article className="project-card" role="listitem">
      <div className="card-header" style={{ borderLeftColor: project.color }}>
        <div className="card-status" style={{ backgroundColor: statusColor.bg, color: statusColor.text }}>
          {project.status}
        </div>
        <div className="card-actions">
          <button className="action-btn" onClick={onEdit} aria-label="Edit project">
            <Edit size={16} />
          </button>
          <button className="action-btn" onClick={onDelete} aria-label="Delete project">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="card-content">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-description">{project.description}</p>

        <div className="progress-section">
          <div className="progress-header">
            <span className="progress-label">Progress</span>
            <span className="progress-value">{project.progress}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${project.progress}%`, backgroundColor: project.color }}
            />
          </div>
          <div className="progress-stats">
            <span>{project.tasks.completed} of {project.tasks.total} tasks</span>
          </div>
        </div>

        <div className="card-meta">
          <div className="meta-item">
            <Calendar size={14} />
            <span>
              {format(new Date(project.startDate), 'MMM d')} – {format(new Date(project.dueDate), 'MMM d, yyyy')}
              {isOverdue && <span className="overdue-badge">Overdue</span>}
            </span>
          </div>
          <div className="meta-item members">
            <Users size={14} />
            <div className="member-avatars">
              {project.members.slice(0, 4).map((member, i) => (
                <div
                  key={member.name}
                  className="member-avatar"
                  style={{
                    backgroundColor: member.color,
                    zIndex: project.members.length - i,
                  }}
                  title={member.name}
                >
                  {member.avatar}
                </div>
              ))}
              {project.members.length > 4 && (
                <div className="member-avatar more" style={{ zIndex: 0 }}>
                  +{project.members.length - 4}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// Project Table Component
function ProjectTable({ projects, onEdit, onDelete, getStatusColor }) {
  return (
    <div className="projects-table-container">
      <table className="projects-table" role="table">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">Status</th>
            <th scope="col">Progress</th>
            <th scope="col">Team</th>
            <th scope="col">Timeline</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(project => {
            const statusColor = getStatusColor(project.status);
            const isOverdue = new Date(project.dueDate) < new Date() && project.status !== 'Done';
            return (
              <tr key={project.id}>
                <td>
                  <div className="table-project">
                    <div className="project-color-dot" style={{ backgroundColor: project.color }} />
                    <div>
                      <span className="table-project-name">{project.name}</span>
                      <span className="table-project-desc">{project.description}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text, borderColor: statusColor.border }}>
                    {project.status}
                  </span>
                </td>
                <td>
                  <div className="table-progress">
                    <div className="progress-bar-sm">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%`, backgroundColor: project.color }}
                      />
                    </div>
                    <span>{project.progress}%</span>
                  </div>
                </td>
                <td>
                  <div className="member-avatars">
                    {project.members.slice(0, 3).map((member, i) => (
                      <div
                        key={member.name}
                        className="member-avatar"
                        style={{ backgroundColor: member.color, zIndex: project.members.length - i }}
                        title={member.name}
                      >
                        {member.avatar}
                      </div>
                    ))}
                    {project.members.length > 3 && (
                      <div className="member-avatar more" style={{ zIndex: 0 }}>
                        +{project.members.length - 3}
                      </div>
                    )}
                  </div>
                </td>
                <td>
                  <div className="timeline">
                    <span className={isOverdue ? 'overdue' : ''}>
                      {format(new Date(project.startDate), 'MMM d')} – {format(new Date(project.dueDate), 'MMM d')}
                    </span>
                    {isOverdue && <span className="overdue-badge-sm">Overdue</span>}
                  </div>
                </td>
                <td>
                  <div className="table-actions">
                    <button className="action-btn" onClick={() => onEdit(project)} aria-label="Edit">
                      <Edit size={16} />
                    </button>
                    <button className="action-btn danger" onClick={() => onDelete(project)} aria-label="Delete">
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
  );
}

// Project Modal Component
function ProjectModal({ project, onClose, onSave }) {
  const isEditing = !!project;
  const [formData, setFormData] = useState({
    name: project?.name || '',
    description: project?.description || '',
    status: project?.status || 'Planning',
    startDate: project?.startDate || '',
    dueDate: project?.dueDate || '',
    color: project?.color || '#2563eb',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">{isEditing ? 'Edit Project' : 'Create New Project'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Project Name *</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                placeholder="Enter project name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="color">Color</label>
              <input
                type="color"
                id="color"
                value={formData.color}
                onChange={(e) => setFormData({...formData, color: e.target.value})}
                className="color-input"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              placeholder="Describe the project..."
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Todo">Todo</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Review">Review</option>
                <option value="Done">Done</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="startDate">Start Date</label>
              <input
                type="date"
                id="startDate"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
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
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
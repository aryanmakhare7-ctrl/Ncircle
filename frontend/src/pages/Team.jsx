import { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  UserPlus,
  Mail,
  Phone,
  MoreVertical,
  Edit,
  Trash2,
  User,
  Shield,
  Clock,
  Activity,
  ChevronDown
} from 'lucide-react';
import { format } from 'date-fns';
import './Team.css';

// Mock data
const mockMembers = [
  {
    id: 1,
    name: 'Sarah Chen',
    email: 'sarah.chen@company.com',
    phone: '+1 (555) 123-4567',
    role: 'Admin',
    avatar: 'SC',
    color: '#2563eb',
    status: 'Active',
    lastActive: '2025-01-22T10:30:00',
    projects: 4,
    tasks: 12,
    joinedDate: '2024-03-15',
  },
  {
    id: 2,
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    phone: '+1 (555) 234-5678',
    role: 'Manager',
    avatar: 'MJ',
    color: '#16a34a',
    status: 'Active',
    lastActive: '2025-01-22T09:15:00',
    projects: 3,
    tasks: 8,
    joinedDate: '2024-05-20',
  },
  {
    id: 3,
    name: 'Alex Kim',
    email: 'alex.kim@company.com',
    phone: '+1 (555) 345-6789',
    role: 'Developer',
    avatar: 'AK',
    color: '#7c3aed',
    status: 'Active',
    lastActive: '2025-01-22T14:45:00',
    projects: 3,
    tasks: 15,
    joinedDate: '2024-07-10',
  },
  {
    id: 4,
    name: 'Emma Wilson',
    email: 'emma.wilson@company.com',
    phone: '+1 (555) 456-7890',
    role: 'Designer',
    avatar: 'EW',
    color: '#f59e0b',
    status: 'Away',
    lastActive: '2025-01-21T16:20:00',
    projects: 2,
    tasks: 6,
    joinedDate: '2024-09-01',
  },
  {
    id: 5,
    name: 'David Park',
    email: 'david.park@company.com',
    phone: '+1 (555) 567-8901',
    role: 'Developer',
    avatar: 'DP',
    color: '#dc2626',
    status: 'Offline',
    lastActive: '2025-01-20T11:00:00',
    projects: 1,
    tasks: 4,
    joinedDate: '2024-11-15',
  },
  {
    id: 6,
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    phone: '+1 (555) 678-9012',
    role: 'Viewer',
    avatar: 'LT',
    color: '#6b7280',
    status: 'Active',
    lastActive: '2025-01-22T08:30:00',
    projects: 1,
    tasks: 2,
    joinedDate: '2025-01-05',
  },
];

const roleOptions = ['All', 'Admin', 'Manager', 'Developer', 'Designer', 'Viewer'];
const statusOptions = ['All', 'Active', 'Away', 'Offline'];

const roleColors = {
  'Admin': { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' },
  'Manager': { bg: '#fffbeb', text: '#f59e0b', border: '#fde68a' },
  'Developer': { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' },
  'Designer': { bg: '#faf5ff', text: '#7c3aed', border: '#e9d5ff' },
  'Viewer': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
  'All': { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
};

const statusColors = {
  'Active': { bg: '#f0fdf4', text: '#16a34a', dot: '#16a34a' },
  'Away': { bg: '#fffbeb', text: '#f59e0b', dot: '#f59e0b' },
  'Offline': { bg: '#f3f4f6', text: '#6b7280', dot: '#9ca3af' },
};

export default function Team() {
  const [view, setView] = useState('grid');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);

  const filteredMembers = mockMembers.filter(member => {
    const matchesRole = roleFilter === 'All' || member.role === roleFilter;
    const matchesStatus = statusFilter === 'All' || member.status === statusFilter;
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesStatus && matchesSearch;
  });

  const getRoleColor = (role) => roleColors[role] || roleColors['All'];
  const getStatusColor = (status) => statusColors[status] || statusColors['Offline'];

  return (
    <div className="team-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Team</h1>
          <p className="page-subtitle">Manage team members and their roles</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => setShowInviteModal(true)}>
            <UserPlus size={18} />
            Invite Member
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="team-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#eff6ff' }}>
            <Users size={24} style={{ color: '#2563eb' }} />
          </div>
          <div className="stat-content">
            <p className="stat-value">{mockMembers.length}</p>
            <p className="stat-label">Total Members</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f0fdf4' }}>
            <Activity size={24} style={{ color: '#16a34a' }} />
          </div>
          <div className="stat-content">
            <p className="stat-value">{mockMembers.filter(m => m.status === 'Active').length}</p>
            <p className="stat-label">Currently Active</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fffbeb' }}>
            <Clock size={24} style={{ color: '#f59e0b' }} />
          </div>
          <div className="stat-content">
            <p className="stat-value">{mockMembers.filter(m => m.status === 'Away').length}</p>
            <p className="stat-label">Away</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f3f4f6' }}>
            <User size={24} style={{ color: '#6b7280' }} />
          </div>
          <div className="stat-content">
            <p className="stat-value">{mockMembers.filter(m => m.status === 'Offline').length}</p>
            <p className="stat-label">Offline</p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search team members..."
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
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by role"
            >
              {roleOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <Activity size={18} />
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
        </div>
        <div className="toolbar-right">
          <div className="view-toggle" role="group" aria-label="View options">
            {['grid', 'list'].map(v => (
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

      {/* Members Grid/List */}
      <div className={`members-container ${view}`} role="list" aria-label="Team members">
        {view === 'grid' ? (
          filteredMembers.map(member => (
            <MemberCard
              key={member.id}
              member={member}
              roleColor={getRoleColor(member.role)}
              statusColor={getStatusColor(member.status)}
              onEdit={() => setEditingMember(member)}
              onDelete={() => {}}
              onClick={() => setSelectedMember(member)}
            />
          ))
        ) : (
          <MemberTable
            members={filteredMembers}
            onEdit={setEditingMember}
            onDelete={() => {}}
            onClick={setSelectedMember}
            getRoleColor={getRoleColor}
            getStatusColor={getStatusColor}
          />
        )}
      </div>

      {filteredMembers.length === 0 && (
        <div className="empty-state">
          <Users size={64} />
          <h3>No team members found</h3>
          <p>Try adjusting your filters or invite a new member</p>
          <button className="btn btn-primary" onClick={() => setShowInviteModal(true)}>
            <UserPlus size={18} />
            Invite Member
          </button>
        </div>
      )}

      {/* Invite/Edit Modal */}
      {(showInviteModal || editingMember) && (
        <MemberModal
          member={editingMember}
          onClose={() => {
            setShowInviteModal(false);
            setEditingMember(null);
          }}
          onSave={() => {
            setShowInviteModal(false);
            setEditingMember(null);
          }}
        />
      )}

      {/* Member Detail Modal */}
      {selectedMember && (
        <MemberDetailModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </div>
  );
}

// Member Card Component
function MemberCard({ member, roleColor, statusColor, onEdit, onDelete, onClick }) {
  return (
    <article className="member-card" role="listitem" onClick={onClick}>
      <div className="card-header">
        <div className="member-avatar" style={{ backgroundColor: member.color }}>
          {member.avatar}
        </div>
        <div className="card-actions">
          <button className="action-btn" onClick={(e) => { e.stopPropagation(); onEdit(); }} aria-label="Edit member">
            <Edit size={16} />
          </button>
          <button className="action-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }} aria-label="Remove member">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="member-name-row">
          <h3 className="member-name">{member.name}</h3>
          <span className="status-dot" style={{ backgroundColor: statusColor.dot }} />
        </div>
        <p className="member-email">{member.email}</p>

        <div className="member-meta">
          <span className="role-badge" style={{ backgroundColor: roleColor.bg, color: roleColor.text, borderColor: roleColor.border }}>
            {member.role}
          </span>
          <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text }}>
            {member.status}
          </span>
        </div>

        <div className="member-stats">
          <div className="stat-item">
            <span className="stat-number">{member.projects}</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{member.tasks}</span>
            <span className="stat-label">Tasks</span>
          </div>
        </div>

        <div className="member-contact">
          <div className="contact-item">
            <Phone size={14} />
            <span>{member.phone}</span>
          </div>
        </div>

        <div className="member-joined">
          <Clock size={14} />
          <span>Joined {format(new Date(member.joinedDate), 'MMM d, yyyy')}</span>
        </div>
      </div>
    </article>
  );
}

// Member Table Component
function MemberTable({ members, onEdit, onDelete, onClick, getRoleColor, getStatusColor }) {
  return (
    <div className="members-table-container">
      <table className="members-table" role="table">
        <thead>
          <tr>
            <th scope="col">Member</th>
            <th scope="col">Role</th>
            <th scope="col">Status</th>
            <th scope="col">Projects</th>
            <th scope="col">Tasks</th>
            <th scope="col">Last Active</th>
            <th scope="col">Joined</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map(member => {
            const roleColor = getRoleColor(member.role);
            const statusColor = getStatusColor(member.status);
            return (
              <tr key={member.id} onClick={() => onClick(member)} style={{ cursor: 'pointer' }}>
                <td>
                  <div className="table-member">
                    <div className="member-avatar" style={{ backgroundColor: member.color }}>
                      {member.avatar}
                    </div>
                    <div>
                      <span className="table-member-name">{member.name}</span>
                      <span className="table-member-email">{member.email}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="role-badge" style={{ backgroundColor: roleColor.bg, color: roleColor.text, borderColor: roleColor.border }}>
                    {member.role}
                  </span>
                </td>
                <td>
                  <div className="status-cell">
                    <span className="status-dot" style={{ backgroundColor: statusColor.dot }} />
                    <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text }}>
                      {member.status}
                    </span>
                  </div>
                </td>
                <td>{member.projects}</td>
                <td>{member.tasks}</td>
                <td>
                  <time dateTime={member.lastActive}>
                    {formatDistanceToNow(new Date(member.lastActive), { addSuffix: true })}
                  </time>
                </td>
                <td>{format(new Date(member.joinedDate), 'MMM d, yyyy')}</td>
                <td>
                  <div className="table-actions">
                    <button className="action-btn" onClick={(e) => { e.stopPropagation(); onEdit(member); }} aria-label="Edit">
                      <Edit size={16} />
                    </button>
                    <button className="action-btn danger" onClick={(e) => { e.stopPropagation(); onDelete(member); }} aria-label="Remove">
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

// Member Modal Component
function MemberModal({ member, onClose, onSave }) {
  const isEditing = !!member;
  const [formData, setFormData] = useState({
    name: member?.name || '',
    email: member?.email || '',
    phone: member?.phone || '',
    role: member?.role || 'Developer',
    status: member?.status || 'Active',
  });

  const roles = ['Admin', 'Manager', 'Developer', 'Designer', 'Viewer'];
  const statuses = ['Active', 'Away', 'Offline'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">{isEditing ? 'Edit Member' : 'Invite New Member'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              placeholder="Enter full name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              placeholder="Enter email address"
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="Enter phone number"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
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
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Invite Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Member Detail Modal Component
function MemberDetailModal({ member, onClose }) {
  const roleColor = roleColors[member.role];
  const statusColor = statusColors[member.status];

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="detail-header">
            <div className="member-avatar lg" style={{ backgroundColor: member.color }}>
              {member.avatar}
            </div>
            <div>
              <h2 id="detail-title">{member.name}</h2>
              <div className="detail-badges">
                <span className="role-badge" style={{ backgroundColor: roleColor.bg, color: roleColor.text, borderColor: roleColor.border }}>
                  {member.role}
                </span>
                <span className="status-badge" style={{ backgroundColor: statusColor.bg, color: statusColor.text }}>
                  <span className="status-dot" style={{ backgroundColor: statusColor.dot }} />
                  {member.status}
                </span>
              </div>
            </div>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-form" style={{ padding: '24px' }}>
          <div className="detail-section">
            <h3>Contact Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <Mail size={18} />
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">{member.email}</span>
                </div>
              </div>
              <div className="detail-item">
                <Phone size={18} />
                <div>
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{member.phone}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Activity</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <Activity size={18} />
                <div>
                  <span className="detail-label">Last Active</span>
                  <span className="detail-value">
                    {formatDistanceToNow(new Date(member.lastActive), { addSuffix: true })}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <Calendar size={18} />
                <div>
                  <span className="detail-label">Joined</span>
                  <span className="detail-value">{format(new Date(member.joinedDate), 'MMM d, yyyy')}</span>
                </div>
              </div>
              <div className="detail-item">
                <FolderKanban size={18} />
                <div>
                  <span className="detail-label">Projects</span>
                  <span className="detail-value">{member.projects}</span>
                </div>
              </div>
              <div className="detail-item">
                <CheckSquare size={18} />
                <div>
                  <span className="detail-label">Tasks Assigned</span>
                  <span className="detail-value">{member.tasks}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Missing imports
import { Users, Grid, List, X, FolderKanban, CheckSquare, Calendar, Mail, Activity } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
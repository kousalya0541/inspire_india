import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, MapPin, MessageSquare, Eye, TrendingUp, 
  Settings, Plus, CheckCircle, XCircle, Edit, Trash2
} from 'lucide-react';
import { monuments, tours } from '../data/mockData';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  const stats = [
    { label: 'Total Monuments', value: '156', icon: MapPin, change: '+12%', color: '#8B4513' },
    { label: 'Active Users', value: '12,450', icon: Users, change: '+8%', color: '#FF9933' },
    { label: 'Discussions', value: '1,234', icon: MessageSquare, change: '+15%', color: '#138808' },
    { label: 'Total Views', value: '245K', icon: Eye, change: '+22%', color: '#D4AF37' },
  ];
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'monuments', label: 'Monuments' },
    { id: 'tours', label: 'Tours' },
    { id: 'users', label: 'Users' },
    { id: 'discussions', label: 'Discussions' },
    { id: 'settings', label: 'Settings' },
  ];
  
  const pendingApprovals = [
    { id: 1, type: 'monument', name: 'Gateway of India', status: 'pending', date: '2024-01-15' },
    { id: 2, type: 'tour', name: 'Golden Triangle Tour', status: 'pending', date: '2024-01-14' },
    { id: 3, type: 'discussion', name: 'Best time to visit Varanasi', status: 'pending', date: '2024-01-13' },
  ];
  
  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <button className="btn btn-primary">
          <Plus size={18} />
          Add New
        </button>
      </div>
      
      {/* Tabs */}
      <div className="admin-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="admin-content"
        >
          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                  <stat.icon size={24} />
                </div>
                <div className="stat-info">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
                <span className="stat-change" style={{ color: '#28A745' }}>
                  <TrendingUp size={14} />
                  {stat.change}
                </span>
              </motion.div>
            ))}
          </div>
          
          {/* Pending Approvals */}
          <div className="pending-section">
            <h2>Pending Approvals</h2>
            <div className="pending-list">
              {pendingApprovals.map(item => (
                <div key={item.id} className="pending-item">
                  <div className="pending-info">
                    <span className="pending-type">{item.type}</span>
                    <h4>{item.name}</h4>
                    <span className="pending-date">{item.date}</span>
                  </div>
                  <div className="pending-actions">
                    <button className="btn-icon success"><CheckCircle size={18} /></button>
                    <button className="btn-icon danger"><XCircle size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="activity-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p>New monument "Mysore Palace" was added</p>
                  <span>2 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p>User "Priya Sharma" reached Explorer level</p>
                  <span>5 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p>Virtual tour "Golden Triangle" was updated</p>
                  <span>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Monuments Tab */}
      {activeTab === 'monuments' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
          <div className="data-table">
            <div className="table-header">
              <h3>Manage Monuments</h3>
              <div className="table-actions">
                <input type="text" placeholder="Search monuments..." className="input" style={{ maxWidth: '300px' }} />
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>State</th>
                  <th>UNESCO</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {monuments.map(monument => (
                  <tr key={monument.id}>
                    <td>
                      <div className="monument-cell">
                        <img src={monument.image} alt={monument.name} />
                        <span>{monument.name}</span>
                      </div>
                    </td>
                    <td>{monument.category}</td>
                    <td>{monument.state}</td>
                    <td>{monument.isUNESCO ? 'Yes' : 'No'}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-icon"><Edit size={16} /></button>
                        <button className="btn-icon"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
      
      {/* Tours Tab */}
      {activeTab === 'tours' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
          <div className="data-table">
            <div className="table-header">
              <h3>Manage Tours</h3>
              <button className="btn btn-primary"><Plus size={18} /> Add Tour</button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tours.map(tour => (
                  <tr key={tour.id}>
                    <td>
                      <div className="monument-cell">
                        <img src={tour.image} alt={tour.name} />
                        <span>{tour.name}</span>
                      </div>
                    </td>
                    <td>{tour.category}</td>
                    <td>{tour.duration}</td>
                    <td>{tour.price}</td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-icon"><Edit size={16} /></button>
                        <button className="btn-icon"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
      
      {/* Users Tab */}
      {activeTab === 'users' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
          <div className="data-table">
            <div className="table-header">
              <h3>Manage Users</h3>
              <input type="text" placeholder="Search users..." className="input" style={{ maxWidth: '300px' }} />
            </div>
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="user-cell">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop" alt="User" />
                      <span>Priya Sharma</span>
                    </div>
                  </td>
                  <td>priya@heritage.in</td>
                  <td><span className="badge badge-primary">Cultural Enthusiast</span></td>
                  <td>2024-01-01</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon"><Edit size={16} /></button>
                      <button className="btn-icon"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="user-cell">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop" alt="User" />
                      <span>Rajesh Kumar</span>
                    </div>
                  </td>
                  <td>rajesh@heritage.in</td>
                  <td><span className="badge badge-accent">Content Creator</span></td>
                  <td>2024-01-02</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon"><Edit size={16} /></button>
                      <button className="btn-icon"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
      
      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="admin-content">
          <div className="settings-section">
            <h2>General Settings</h2>
            <div className="settings-card">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Site Name</h4>
                  <p>Name displayed in the header and title</p>
                </div>
                <input type="text" className="input" defaultValue="Bharat Heritage Explorer" />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Allow New Registrations</h4>
                  <p>Enable or disable user registration</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Moderate Discussions</h4>
                  <p>Require approval for new discussion posts</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      
      <style>{`
        .admin-page {
          min-height: 100vh;
        }
        
        .admin-tabs {
          display: flex;
          gap: 8px;
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          overflow-x: auto;
        }
        
        .tab {
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
          white-space: nowrap;
          transition: var(--transition);
        }
        
        .tab:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .tab.active {
          background: var(--primary);
          color: white;
        }
        
        .admin-content {
          padding: 32px;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .stat-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-info {
          flex: 1;
        }
        
        .stat-value {
          display: block;
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .stat-change {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 600;
        }
        
        .pending-section,
        .activity-section {
          margin-bottom: 32px;
        }
        
        .pending-section h2,
        .activity-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .pending-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .pending-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .pending-type {
          font-size: 12px;
          color: var(--primary);
          text-transform: uppercase;
          font-weight: 600;
        }
        
        .pending-info h4 {
          font-size: 15px;
          margin: 4px 0;
        }
        
        .pending-date {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .pending-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--background);
          transition: var(--transition);
        }
        
        .btn-icon:hover {
          background: rgba(139, 69, 19, 0.1);
        }
        
        .btn-icon.success:hover {
          color: var(--success);
        }
        
        .btn-icon.danger:hover {
          color: var(--error);
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          gap: 16px;
        }
        
        .activity-dot {
          width: 10px;
          height: 10px;
          background: var(--primary);
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }
        
        .activity-content p {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .activity-content span {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        /* Data Table */
        .data-table {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .table-header h3 {
          font-size: 18px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
        }
        
        th, td {
          padding: 14px 20px;
          text-align: left;
        }
        
        th {
          background: var(--background);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
        }
        
        td {
          border-bottom: 1px solid var(--border);
          font-size: 14px;
        }
        
        .monument-cell,
        .user-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .monument-cell img,
        .user-cell img {
          width: 48px;
          height: 36px;
          border-radius: 6px;
          object-fit: cover;
        }
        
        .user-cell img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
        }
        
        .action-btns {
          display: flex;
          gap: 8px;
        }
        
        /* Settings */
        .settings-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .settings-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid var(--border);
        }
        
        .setting-item:last-child {
          border-bottom: none;
        }
        
        .setting-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .setting-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .setting-item .input {
          max-width: 300px;
        }
        
        .toggle {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 26px;
        }
        
        .toggle input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        
        .slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background: var(--border);
          border-radius: 26px;
          transition: var(--transition);
        }
        
        .slider:before {
          position: absolute;
          content: "";
          height: 20px;
          width: 20px;
          left: 3px;
          bottom: 3px;
          background: white;
          border-radius: 50%;
          transition: var(--transition);
        }
        
        .toggle input:checked + .slider {
          background: var(--primary);
        }
        
        .toggle input:checked + .slider:before {
          transform: translateX(24px);
        }
        
        @media (max-width: 768px) {
          .admin-content {
            padding: 16px;
          }
          
          .table-header {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}

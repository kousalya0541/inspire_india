import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PenTool, Image, FileText, Eye, Clock, 
  CheckCircle, Plus, Edit, Trash2, Upload
} from 'lucide-react';

export default function ContentCreator() {
  const [activeSection, setActiveSection] = useState('content');
  
  const contentStats = [
    { label: 'Total Articles', value: '45', icon: FileText },
    { label: 'Photos Uploaded', value: '230', icon: Image },
    { label: 'Total Views', value: '15.2K', icon: Eye },
    { label: 'Pending Review', value: '5', icon: Clock },
  ];
  
  const articles = [
    { id: 1, title: 'The Magnificent Taj Mahal: A Complete Guide', status: 'published', views: '5.2K', date: '2024-01-15' },
    { id: 2, title: 'Exploring the Ancient Khajuraho Temples', status: 'published', views: '3.8K', date: '2024-01-12' },
    { id: 3, title: 'Virtual Tour Guide: Red Fort Delhi', status: 'draft', views: '-', date: '2024-01-10' },
    { id: 4, title: 'Architecture of Hawa Mahal', status: 'pending', views: '-', date: '2024-01-08' },
  ];
  
  const sections = [
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'media', label: 'Media Library', icon: Image },
    { id: 'tours', label: 'Tour Creator', icon: Eye },
    { id: 'analytics', label: 'Analytics', icon: CheckCircle },
  ];
  
  return (
    <div className="creator-page">
      <div className="page-header">
        <h1 className="page-title">Content Creator Studio</h1>
        <button className="btn btn-primary">
          <Plus size={18} />
          New Article
        </button>
      </div>
      
      {/* Stats */}
      <div className="creator-stats">
        {contentStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <stat.icon size={24} className="stat-icon" />
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>
      
      {/* Section Tabs */}
      <div className="section-tabs">
        {sections.map(section => (
          <button
            key={section.id}
            className={`section-tab ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
          >
            <section.icon size={18} />
            {section.label}
          </button>
        ))}
      </div>
      
      {/* Content Section */}
      {activeSection === 'content' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="creator-content"
        >
          <div className="content-header">
            <h2>Your Articles</h2>
            <div className="filter-group">
              <select>
                <option>All Status</option>
                <option>Published</option>
                <option>Draft</option>
                <option>Pending</option>
              </select>
            </div>
          </div>
          
          <div className="articles-list">
            {articles.map(article => (
              <div key={article.id} className="article-card">
                <div className="article-info">
                  <h3>{article.title}</h3>
                  <div className="article-meta">
                    <span className={`status ${article.status}`}>
                      {article.status}
                    </span>
                    <span><Clock size={14} /> {article.date}</span>
                    {article.views !== '-' && <span><Eye size={14} /> {article.views}</span>}
                  </div>
                </div>
                <div className="article-actions">
                  <button className="btn-icon"><Edit size={16} /></button>
                  <button className="btn-icon"><Eye size={16} /></button>
                  <button className="btn-icon"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Media Section */}
      {activeSection === 'media' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="creator-content"
        >
          <div className="upload-section">
            <div className="upload-area">
              <Upload size={48} />
              <h3>Upload Media</h3>
              <p>Drag and drop images or click to browse</p>
              <button className="btn btn-primary">Choose Files</button>
            </div>
          </div>
          
          <div className="media-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="media-item">
                <img src={`https://images.unsplash.com/photo-1564507592333-c60657eea523?w=200&h=200&fit=crop&sig=${i}`} alt="Media" />
                <div className="media-overlay">
                  <button className="btn-icon">View</button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Tour Creator Section */}
      {activeSection === 'tours' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="creator-content"
        >
          <div className="tour-creator">
            <h2>Create New Virtual Tour</h2>
            <div className="tour-form">
              <div className="form-grid">
                <div className="input-group">
                  <label>Tour Name</label>
                  <input type="text" placeholder="e.g., Golden Triangle Adventure" />
                </div>
                <div className="input-group">
                  <label>Category</label>
                  <select>
                    <option>Heritage</option>
                    <option>Spiritual</option>
                    <option>Adventure</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Duration</label>
                  <input type="text" placeholder="e.g., 5 Days / 4 Nights" />
                </div>
                <div className="input-group">
                  <label>Price</label>
                  <input type="text" placeholder="e.g., ₹25,000" />
                </div>
              </div>
              <div className="input-group">
                <label>Description</label>
                <textarea placeholder="Describe the tour experience..." rows={4}></textarea>
              </div>
              <div className="input-group">
                <label>Tour Cover Image</label>
                <div className="image-upload">
                  <Image size={32} />
                  <span>Click to upload cover image</span>
                </div>
              </div>
              <button className="btn btn-primary">Create Tour</button>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Analytics Section */}
      {activeSection === 'analytics' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="creator-content"
        >
          <div className="analytics-grid">
            <div className="analytics-card">
              <h3>Content Performance</h3>
              <div className="chart-placeholder">
                <p>Your articles have reached 15,234 views this month</p>
              </div>
            </div>
            <div className="analytics-card">
              <h3>Top Performing Content</h3>
              <div className="top-content">
                <div className="top-item">
                  <span>1</span>
                  <p>The Magnificent Taj Mahal Guide</p>
                  <strong>5.2K views</strong>
                </div>
                <div className="top-item">
                  <span>2</span>
                  <p>Khajuraho Temple Architecture</p>
                  <strong>3.8K views</strong>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      
      <style>{`
        .creator-page {
          min-height: 100vh;
        }
        
        .creator-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 24px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .stat-card {
          text-align: center;
          padding: 20px;
          background: var(--background);
          border-radius: var(--radius-md);
        }
        
        .stat-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .section-tabs {
          display: flex;
          gap: 8px;
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .section-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .section-tab:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .section-tab.active {
          background: var(--primary);
          color: white;
        }
        
        .creator-content {
          padding: 32px;
        }
        
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .content-header h2 {
          font-size: 20px;
        }
        
        .filter-group select {
          padding: 8px 16px;
          background: var(--background-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
        }
        
        .articles-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .article-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .article-info h3 {
          font-size: 16px;
          margin-bottom: 8px;
        }
        
        .article-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .article-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .status {
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status.published {
          background: rgba(40, 167, 69, 0.15);
          color: var(--success);
        }
        
        .status.draft {
          background: rgba(102, 102, 102, 0.15);
          color: var(--text-secondary);
        }
        
        .status.pending {
          background: rgba(255, 153, 51, 0.15);
          color: #cc7a00;
        }
        
        .article-actions {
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
        
        /* Upload Section */
        .upload-section {
          margin-bottom: 32px;
        }
        
        .upload-area {
          border: 2px dashed var(--border);
          border-radius: var(--radius-md);
          padding: 60px;
          text-align: center;
          background: var(--background-card);
        }
        
        .upload-area svg {
          color: var(--text-light);
          margin-bottom: 16px;
        }
        
        .upload-area h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .upload-area p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        
        .media-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
        }
        
        .media-item {
          position: relative;
          aspect-ratio: 1;
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        
        .media-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .media-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        
        .media-item:hover .media-overlay {
          opacity: 1;
        }
        
        /* Tour Creator */
        .tour-creator h2 {
          font-size: 20px;
          margin-bottom: 24px;
        }
        
        .tour-form {
          background: var(--background-card);
          padding: 32px;
          border-radius: var(--radius-md);
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .tour-form .input-group {
          margin-bottom: 20px;
        }
        
        .image-upload {
          border: 2px dashed var(--border);
          border-radius: var(--radius-md);
          padding: 40px;
          text-align: center;
          cursor: pointer;
        }
        
        .image-upload svg {
          color: var(--text-light);
          margin-bottom: 8px;
        }
        
        .image-upload span {
          display: block;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        /* Analytics */
        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        
        .analytics-card {
          background: var(--background-card);
          padding: 24px;
          border-radius: var(--radius-md);
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .analytics-card h3 {
          font-size: 16px;
          margin-bottom: 16px;
        }
        
        .chart-placeholder {
          padding: 40px;
          background: var(--background);
          border-radius: var(--radius-sm);
          text-align: center;
          color: var(--text-secondary);
        }
        
        .top-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .top-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--background);
          border-radius: var(--radius-sm);
        }
        
        .top-item span {
          width: 24px;
          height: 24px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }
        
        .top-item p {
          flex: 1;
          font-size: 14px;
        }
        
        .top-item strong {
          color: var(--primary);
        }
        
        @media (max-width: 768px) {
          .creator-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .form-grid,
          .analytics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

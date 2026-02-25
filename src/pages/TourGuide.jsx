import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, Video, MessageCircle, Users, Star, 
  Calendar, Play, Settings, Headphones, Phone
} from 'lucide-react';

export default function TourGuide() {
  const [activeTab, setActiveTab] = useState('live');
  
  const stats = [
    { label: 'Active Tours', value: '3', icon: Video },
    { label: 'Total Viewers', value: '156', icon: Users },
    { label: 'Avg Rating', value: '4.8', icon: Star },
    { label: 'Sessions', value: '45', icon: Calendar },
  ];
  
  const liveTours = [
    { id: 1, name: 'Taj Mahal Virtual Tour', viewers: 45, status: 'live', rating: 4.9 },
    { id: 2, name: 'Red Fort Heritage Walk', viewers: 32, status: 'live', rating: 4.7 },
    { id: 3, name: 'Golden Triangle Experience', viewers: 0, status: 'scheduled', rating: 4.8 },
  ];
  
  const recentReviews = [
    { user: 'Priya Sharma', rating: 5, comment: 'Amazing tour! Learned so much about the history.', date: '2 hours ago' },
    { user: 'Rahul Verma', rating: 5, comment: 'The guide was very knowledgeable and engaging.', date: '5 hours ago' },
    { user: 'Anjali Patel', rating: 4, comment: 'Great experience, would recommend!', date: '1 day ago' },
  ];
  
  return (
    <div className="tourguide-page">
      <div className="page-header">
        <h1 className="page-title">Tour Guide Studio</h1>
        <button className="btn btn-primary">
          <Video size={18} />
          Start Live Tour
        </button>
      </div>
      
      {/* Stats */}
      <div className="guide-stats">
        {stats.map((stat, index) => (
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
      
      {/* Main Content Grid */}
      <div className="guide-content">
        {/* Live Tours Section */}
        <div className="live-section">
          <div className="section-header">
            <h2>
              <span className="live-indicator"></span>
              Live & Scheduled Tours
            </h2>
          </div>
          
          <div className="tours-list">
            {liveTours.map(tour => (
              <div key={tour.id} className={`tour-item ${tour.status}`}>
                <div className="tour-status">
                  {tour.status === 'live' && <span className="status-badge live">LIVE</span>}
                  {tour.status === 'scheduled' && <span className="status-badge scheduled">Scheduled</span>}
                </div>
                <h3>{tour.name}</h3>
                <div className="tour-meta">
                  {tour.status === 'live' && (
                    <span><Users size={14} /> {tour.viewers} watching</span>
                  )}
                  <span><Star size={14} fill="#FFD700" color="#FFD700" /> {tour.rating}</span>
                </div>
                <div className="tour-actions">
                  {tour.status === 'live' ? (
                    <>
                      <button className="btn btn-primary btn-sm">
                        <Mic size={14} /> Manage
                      </button>
                      <button className="btn btn-outline btn-sm">
                        <MessageCircle size={14} /> Chat
                      </button>
                    </>
                  ) : (
                    <button className="btn btn-outline btn-sm">
                      <Play size={14} /> Start Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Recent Reviews</h2>
          <div className="reviews-list">
            {recentReviews.map((review, index) => (
              <div key={index} className="review-card">
                <div className="review-header">
                  <span className="reviewer-name">{review.user}</span>
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? '#FFD700' : 'none'} color="#FFD700" />
                    ))}
                  </div>
                </div>
                <p className="review-comment">"{review.comment}"</p>
                <span className="review-date">{review.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card">
            <Video size={32} />
            <span>Start New Tour</span>
          </button>
          <button className="action-card">
            <Headphones size={32} />
            <span>Join Live Chat</span>
          </button>
          <button className="action-card">
            <MessageCircle size={32} />
            <span>View Messages</span>
          </button>
          <button className="action-card">
            <Settings size={32} />
            <span>Settings</span>
          </button>
        </div>
      </div>
      
      {/* Audio Guide Manager */}
      <div className="audio-section">
        <h2>Audio Guide Management</h2>
        <div className="audio-list">
          <div className="audio-item">
            <div className="audio-info">
              <h4>Taj Mahal - Main Entrance</h4>
              <p>Duration: 2:30 | Language: English</p>
            </div>
            <div className="audio-controls">
              <button className="btn btn-outline btn-sm">Edit</button>
              <button className="btn btn-primary btn-sm">Preview</button>
            </div>
          </div>
          <div className="audio-item">
            <div className="audio-info">
              <h4>Red Fort - Diwan-i-Khas</h4>
              <p>Duration: 3:15 | Language: English</p>
            </div>
            <div className="audio-controls">
              <button className="btn btn-outline btn-sm">Edit</button>
              <button className="btn btn-primary btn-sm">Preview</button>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .tourguide-page {
          min-height: 100vh;
        }
        
        .guide-stats {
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
        
        .guide-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          padding: 32px;
        }
        
        .section-header {
          margin-bottom: 20px;
        }
        
        .section-header h2 {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 20px;
        }
        
        .live-indicator {
          width: 12px;
          height: 12px;
          background: #DC3545;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .tours-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .tour-item {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 20px;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .tour-status {
          margin-bottom: 12px;
        }
        
        .status-badge {
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .status-badge.live {
          background: rgba(220, 53, 69, 0.15);
          color: #DC3545;
        }
        
        .status-badge.scheduled {
          background: rgba(255, 153, 51, 0.15);
          color: #cc7a00;
        }
        
        .tour-item h3 {
          font-size: 17px;
          margin-bottom: 8px;
        }
        
        .tour-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }
        
        .tour-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .tour-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-sm {
          padding: 8px 16px;
          font-size: 13px;
        }
        
        /* Reviews */
        .reviews-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .review-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        
        .reviewer-name {
          font-weight: 600;
          font-size: 14px;
        }
        
        .review-rating {
          display: flex;
          gap: 2px;
        }
        
        .review-comment {
          font-size: 14px;
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 8px;
        }
        
        .review-date {
          font-size: 12px;
          color: var(--text-light);
        }
        
        /* Quick Actions */
        .quick-actions {
          padding: 0 32px 32px;
        }
        
        .quick-actions h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .actions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        
        .action-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 24px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
          transition: var(--transition);
        }
        
        .action-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 20px var(--shadow-strong);
        }
        
        .action-card svg {
          color: var(--primary);
        }
        
        .action-card span {
          font-size: 14px;
          font-weight: 500;
        }
        
        /* Audio Section */
        .audio-section {
          padding: 0 32px 32px;
        }
        
        .audio-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .audio-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .audio-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .audio-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .audio-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .audio-controls {
          display: flex;
          gap: 12px;
        }
        
        @media (max-width: 1024px) {
          .guide-content {
            grid-template-columns: 1fr;
          }
          
          .actions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .guide-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}

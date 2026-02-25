import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, MapPin, Calendar, Star, Award,
  Edit, Camera, Heart, BookOpen, Compass, Settings
} from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  
  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first virtual tour', icon: Compass, earned: true },
    { id: 2, name: 'Explorer', description: 'Visit 10 monuments', icon: MapPin, earned: true },
    { id: 3, name: 'History Buff', description: 'Read 50 articles', icon: BookOpen, earned: true },
    { id: 4, name: 'Culture Champion', description: 'Complete 5 heritage tours', icon: Award, earned: false },
    { id: 5, name: 'Expert Guide', description: 'Earn 100 5-star reviews', icon: Star, earned: false },
  ];
  
  const favorites = [
    { id: 1, name: 'Taj Mahal', location: 'Agra, Uttar Pradesh', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=200&h=150&fit=crop' },
    { id: 2, name: 'Hawa Mahal', location: 'Jaipur, Rajasthan', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=200&h=150&fit=crop' },
    { id: 3, name: 'Varanasi Ghats', location: 'Varanasi, Uttar Pradesh', image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=200&h=150&fit=crop' },
  ];
  
  const completedTours = [
    { id: 1, name: 'Golden Triangle Tour', date: '2024-01-10', rating: 5 },
    { id: 2, name: 'Spiritual Varanasi', date: '2024-01-05', rating: 5 },
  ];
  
  const getRoleLabel = (role) => {
    switch (role) {
      case ROLES.ADMIN: return 'Administrator';
      case ROLES.CULTURAL_ENTHUSIAST: return 'Cultural Enthusiast';
      case ROLES.CONTENT_CREATOR: return 'Content Creator';
      case ROLES.TOUR_GUIDE: return 'Tour Guide';
      default: return 'User';
    }
  };
  
  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-cover">
          <div className="cover-gradient"></div>
        </div>
        <div className="profile-info">
          <div className="avatar-section">
            <div className="avatar">
              <img src={user?.avatar} alt={user?.name} />
              <button className="avatar-edit">
                <Camera size={16} />
              </button>
            </div>
          </div>
          <div className="profile-details">
            <h1>{user?.name}</h1>
            <p className="profile-role">{getRoleLabel(user?.role)}</p>
            <p className="profile-email">
              <Mail size={16} />
              {user?.email}
            </p>
          </div>
          <div className="profile-actions">
            <button className="btn btn-outline">
              <Edit size={16} />
              Edit Profile
            </button>
            <button className="btn btn-ghost" onClick={logout}>
              <Settings size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div className="profile-stats">
        <div className="stat">
          <span className="stat-value">24</span>
          <span className="stat-label">Tours Completed</span>
        </div>
        <div className="stat">
          <span className="stat-value">56</span>
          <span className="stat-label">Places Visited</span>
        </div>
        <div className="stat">
          <span className="stat-value">12</span>
          <span className="stat-label">Achievements</span>
        </div>
        <div className="stat">
          <span className="stat-value">4.8</span>
          <span className="stat-label">Avg Rating</span>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="profile-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          Favorites
        </button>
        <button 
          className={`tab ${activeTab === 'achievements' ? 'active' : ''}`}
          onClick={() => setActiveTab('achievements')}
        >
          Achievements
        </button>
        <button 
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
      </div>
      
      {/* Tab Content */}
      <div className="profile-content">
        {activeTab === 'overview' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="overview-content"
          >
            <div className="section">
              <h2>About</h2>
              <p>
                Passionate about exploring and preserving Indian heritage. 
                Dedicated to sharing the rich culture and history of India with the world.
              </p>
            </div>
            
            <div className="section">
              <h2>Recent Activity</h2>
              <div className="activity-list">
                <div className="activity-item">
                  <Compass size={20} />
                  <div>
                    <h4>Completed Golden Triangle Tour</h4>
                    <p>2 days ago</p>
                  </div>
                </div>
                <div className="activity-item">
                  <Heart size={20} />
                  <div>
                    <h4>Saved Taj Mahal to favorites</h4>
                    <p>1 week ago</p>
                  </div>
                </div>
                <div className="activity-item">
                  <BookOpen size={20} />
                  <div>
                    <h4>Read "History of Mughal Architecture"</h4>
                    <p>2 weeks ago</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {activeTab === 'favorites' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="favorites-content"
          >
            <h2>Favorite Monuments</h2>
            <div className="favorites-grid">
              {favorites.map(place => (
                <div key={place.id} className="favorite-card">
                  <img src={place.image} alt={place.name} />
                  <div className="favorite-info">
                    <h4>{place.name}</h4>
                    <p>{place.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        
        {activeTab === 'achievements' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="achievements-content"
          >
            <h2>Your Achievements</h2>
            <div className="achievements-grid">
              {achievements.map(achievement => (
                <div 
                  key={achievement.id} 
                  className={`achievement-card ${achievement.earned ? 'earned' : 'locked'}`}
                >
                  <div className="achievement-icon">
                    <achievement.icon size={28} />
                  </div>
                  <h4>{achievement.name}</h4>
                  <p>{achievement.description}</p>
                  {achievement.earned && <span className="earned-badge">✓ Earned</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
        
        {activeTab === 'history' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="history-content"
          >
            <h2>Completed Tours</h2>
            <div className="history-list">
              {completedTours.map(tour => (
                <div key={tour.id} className="history-item">
                  <div className="history-info">
                    <h4>{tour.name}</h4>
                    <p>Completed on {tour.date}</p>
                  </div>
                  <div className="history-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < tour.rating ? '#FFD700' : 'none'} color="#FFD700" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
      
      <style>{`
        .profile-page {
          min-height: 100vh;
        }
        
        .profile-header {
          position: relative;
          margin-bottom: 80px;
        }
        
        .profile-cover {
          height: 200px;
          position: relative;
          overflow: hidden;
        }
        
        .cover-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 50%, #4a2810 100%);
        }
        
        .profile-info {
          position: absolute;
          bottom: -60px;
          left: 0;
          right: 0;
          padding: 0 32px;
          display: flex;
          align-items: flex-end;
          gap: 24px;
        }
        
        .avatar-section {
          flex-shrink: 0;
        }
        
        .avatar {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--background-card);
          position: relative;
        }
        
        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .avatar-edit {
          position: absolute;
          bottom: 8px;
          right: 8px;
          width: 36px;
          height: 36px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 2px solid white;
        }
        
        .profile-details {
          flex: 1;
          padding-bottom: 12px;
        }
        
        .profile-details h1 {
          font-size: 28px;
          margin-bottom: 4px;
        }
        
        .profile-role {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .profile-email {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .profile-actions {
          display: flex;
          gap: 12px;
          padding-bottom: 12px;
        }
        
        .profile-stats {
          display: flex;
          justify-content: center;
          gap: 48px;
          padding: 24px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-value {
          display: block;
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
          color: var(--primary);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .profile-tabs {
          display: flex;
          justify-content: center;
          gap: 8px;
          padding: 16px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .tab {
          padding: 10px 24px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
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
        
        .profile-content {
          padding: 32px;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .section {
          margin-bottom: 32px;
        }
        
        .section h2,
        .profile-content h2 {
          font-size: 20px;
          margin-bottom: 16px;
        }
        
        .section p {
          color: var(--text-secondary);
          line-height: 1.7;
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          gap: 16px;
          padding: 16px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .activity-item svg {
          color: var(--primary);
        }
        
        .activity-item h4 {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .activity-item p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        /* Favorites */
        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }
        
        .favorite-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .favorite-card img {
          width: 100%;
          height: 150px;
          object-fit: cover;
        }
        
        .favorite-info {
          padding: 16px;
        }
        
        .favorite-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .favorite-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Achievements */
        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        
        .achievement-card {
          padding: 24px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          text-align: center;
          box-shadow: 0 2px 12px var(--shadow);
          position: relative;
        }
        
        .achievement-card.locked {
          opacity: 0.5;
        }
        
        .achievement-icon {
          width: 56px;
          height: 56px;
          background: rgba(139, 69, 19, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
          color: var(--primary);
        }
        
        .achievement-card.locked .achievement-icon {
          background: var(--border);
          color: var(--text-light);
        }
        
        .achievement-card h4 {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .achievement-card p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .earned-badge {
          display: inline-block;
          margin-top: 12px;
          padding: 4px 12px;
          background: rgba(40, 167, 69, 0.15);
          color: var(--success);
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
        }
        
        /* History */
        .history-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .history-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .history-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .history-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .history-rating {
          display: flex;
          gap: 2px;
        }
        
        @media (max-width: 768px) {
          .profile-info {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          
          .profile-details {
            padding-bottom: 0;
          }
          
          .profile-actions {
            padding-bottom: 0;
          }
          
          .profile-stats {
            flex-wrap: wrap;
            gap: 24px;
          }
        }
      `}</style>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, ThumbsUp, Search, Filter, 
  Clock, User, ChevronRight, Plus
} from 'lucide-react';
import { discussions } from '../data/mockData';

export default function Discussions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showNewPost, setShowNewPost] = useState(false);
  
  const categories = ['all', 'Travel Tips', 'Recommendations', 'History', 'Photography'];
  
  const filteredDiscussions = discussions.filter(disc => {
    const matchesSearch = disc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      disc.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || disc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="discussions-page">
      <div className="page-header">
        <h1 className="page-title">Cultural Discussions</h1>
        <button className="btn btn-primary" onClick={() => setShowNewPost(true)}>
          <Plus size={18} />
          New Discussion
        </button>
      </div>
      
      {/* Search & Filter */}
      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search discussions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>
      
      {/* Discussions List */}
      <div className="page-content">
        <div className="discussions-list">
          {filteredDiscussions.map((discussion, index) => (
            <motion.div
              key={discussion.id}
              className="discussion-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="discussion-avatar">
                <img src={discussion.avatar} alt={discussion.author} />
              </div>
              
              <div className="discussion-content">
                <div className="discussion-meta">
                  <span className="author">{discussion.author}</span>
                  <span className="dot">•</span>
                  <span className="date">{discussion.date}</span>
                  <span className="category-badge">{discussion.category}</span>
                </div>
                
                <h3>{discussion.title}</h3>
                <p>{discussion.content}</p>
                
                <div className="discussion-stats">
                  <span>
                    <MessageCircle size={16} />
                    {discussion.replies} replies
                  </span>
                  <span>
                    <ThumbsUp size={16} />
                    {discussion.likes} likes
                  </span>
                </div>
              </div>
              
              <ChevronRight size={20} className="chevron" />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* New Post Modal */}
      {showNewPost && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowNewPost(false)}
        >
          <motion.div 
            className="new-post-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Start a New Discussion</h2>
              <button onClick={() => setShowNewPost(false)}>×</button>
            </div>
            
            <form className="post-form">
              <div className="input-group">
                <label>Title</label>
                <input type="text" placeholder="What's your question or topic?" />
              </div>
              
              <div className="input-group">
                <label>Category</label>
                <select>
                  {categories.slice(1).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              
              <div className="input-group">
                <label>Content</label>
                <textarea placeholder="Share your thoughts, questions, or experiences..." rows={6}></textarea>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowNewPost(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Post Discussion
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      
      <style>{`
        .discussions-page {
          min-height: 100vh;
        }
        
        .filter-bar {
          padding: 20px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          display: flex;
          gap: 20px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: var(--background);
          border-radius: var(--radius-sm);
          flex: 1;
          max-width: 400px;
        }
        
        .search-box input {
          flex: 1;
          background: transparent;
          font-size: 14px;
        }
        
        .search-box svg {
          color: var(--text-light);
        }
        
        .category-filters {
          display: flex;
          gap:  flex-wrap: wrap8px;
         ;
        }
        
        .filter-btn {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 13px;
          background: var(--background);
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .filter-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .filter-btn.active {
          background: var(--primary);
          color: white;
        }
        
        .discussions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .discussion-card {
          display: flex;
          gap: 16px;
          padding: 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
          transition: var(--transition);
          cursor: pointer;
        }
        
        .discussion-card:hover {
          transform: translateX(4px);
          box-shadow: 0 4px 20px var(--shadow-strong);
        }
        
        .discussion-avatar img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .discussion-content {
          flex: 1;
        }
        
        .discussion-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          font-size: 13px;
        }
        
        .author {
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .dot {
          color: var(--text-light);
        }
        
        .date {
          color: var(--text-secondary);
        }
        
        .category-badge {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 11px;
        }
        
        .discussion-content h3 {
          font-size: 17px;
          margin-bottom: 6px;
        }
        
        .discussion-content p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .discussion-stats {
          display: flex;
          gap: 20px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .discussion-stats span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .chevron {
          color: var(--text-light);
          align-self: center;
        }
        
        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 24px;
        }
        
        .new-post-modal {
          background: var(--background-card);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 560px;
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .modal-header button {
          width: 32px;
          height: 32px;
          background: var(--background);
          border-radius: 50%;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .post-form {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .post-form textarea {
          resize: vertical;
          min-height: 120px;
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
        }
        
        @media (max-width: 768px) {
          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: none;
          }
          
          .discussion-card {
            flex-direction: column;
          }
          
          .discussion-avatar {
            display: none;
          }
          
          .chevron {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

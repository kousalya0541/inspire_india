import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, Star, Clock, Calendar, ArrowLeft, Share2, 
  Heart, Play, ChevronRight, ExternalLink, Phone, Mail
} from 'lucide-react';
import { monuments } from '../data/mockData';

export default function MonumentDetail() {
  const { id } = useParams();
  const monument = monuments.find(m => m.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('overview');
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  if (!monument) {
    return (
      <div className="not-found">
        <h2>Monument not found</h2>
        <Link to="/monuments" className="btn btn-primary">Back to Monuments</Link>
      </div>
    );
  }
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'history', label: 'History' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'visit', label: 'Plan Visit' },
  ];
  
  return (
    <div className="monument-detail-page">
      {/* Hero Section */}
      <div className="detail-hero">
        <div className="hero-image-container">
          <img 
            src={monument.images[currentImageIndex] || monument.image} 
            alt={monument.name}
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <Link to="/monuments" className="back-link">
            <ArrowLeft size={20} />
            Back to Monuments
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {monument.isUNESCO && <span className="unesco-badge-large">UNESCO World Heritage Site</span>}
            <h1>{monument.name}</h1>
            <p className="location">
              <MapPin size={20} />
              {monument.location}
            </p>
            
            <div className="hero-meta">
              <div className="rating">
                <Star size={18} fill="#FFD700" color="#FFD700" />
                <span className="rating-value">{monument.rating}</span>
                <span className="reviews">({monument.reviews.toLocaleString()} reviews)</span>
              </div>
              <span className="era-badge">{monument.era}</span>
            </div>
          </motion.div>
        </div>
        
        {/* Image Gallery Thumbnails */}
        {monument.images && monument.images.length > 1 && (
          <div className="image-thumbnails">
            {monument.images.map((img, index) => (
              <button
                key={index}
                className={`thumbnail ${currentImageIndex === index ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img src={img} alt={`${monument.name} ${index + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="action-bar">
        <div className="action-left">
          <button 
            className={`btn ${isFavorite ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart size={18} fill={isFavorite ? 'white' : 'none'} />
            {isFavorite ? 'Saved' : 'Save'}
          </button>
          <button className="btn btn-outline">
            <Share2 size={18} />
            Share
          </button>
          <Link to={`/tours/${monument.id}`} className="btn btn-secondary">
            <Play size={18} />
            Virtual Tour
          </Link>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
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
      </div>
      
      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overview-tab"
          >
            <div className="content-grid">
              <div className="main-content">
                <section className="content-section">
                  <h2>About {monument.name}</h2>
                  <p>{monument.description}</p>
                </section>
                
                <section className="content-section">
                  <h3>Key Highlights</h3>
                  <div className="highlights-grid">
                    {monument.highlights.map((highlight, index) => (
                      <div key={index} className="highlight-item">
                        <ChevronRight size={18} className="highlight-icon" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              
              <div className="sidebar-content">
                <div className="info-card">
                  <h4>Quick Facts</h4>
                  <div className="info-item">
                    <span className="label">Category</span>
                    <span className="value">{monument.category}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Era</span>
                    <span className="value">{monument.era}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">State</span>
                    <span className="value">{monument.state}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        
        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="history-tab"
          >
            <section className="content-section">
              <h2>Historical Background</h2>
              <p>{monument.history}</p>
            </section>
          </motion.div>
        )}
        
        {activeTab === 'architecture' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="architecture-tab"
          >
            <section className="content-section">
              <h2>Architectural Details</h2>
              <p>{monument.architecture}</p>
            </section>
          </motion.div>
        )}
        
        {activeTab === 'visit' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="visit-tab"
          >
            <div className="visit-grid">
              <div className="visit-card">
                <Clock size={24} className="visit-icon" />
                <h4>Visiting Hours</h4>
                <p>{monument.visitingHours}</p>
              </div>
              <div className="visit-card">
                <Calendar size={24} className="visit-icon" />
                <h4>Best Time to Visit</h4>
                <p>{monument.bestTime}</p>
              </div>
              <div className="visit-card">
                <MapPin size={24} className="visit-icon" />
                <h4>Entry Fee</h4>
                <p>{monument.entryFee}</p>
              </div>
            </div>
            
            <section className="content-section">
              <h3>Location</h3>
              <div className="map-placeholder">
                <MapPin size={32} />
                <p>Coordinates: {monument.coordinates.lat}°N, {monument.coordinates.lng}°E</p>
              </div>
            </section>
          </motion.div>
        )}
      </div>
      
      {/* Related Monuments */}
      <section className="related-section">
        <div className="container">
          <h2>Related Monuments</h2>
          <div className="related-grid">
            {monuments
              .filter(m => m.id !== monument.id && m.state === monument.state)
              .slice(0, 3)
              .map(m => (
                <Link key={m.id} to={`/monuments/${m.id}`} className="related-card">
                  <img src={m.image} alt={m.name} />
                  <div className="related-info">
                    <h4>{m.name}</h4>
                    <p>{m.location}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      
      <style>{`
        .monument-detail-page {
          min-height: 100vh;
        }
        
        .not-found {
          text-align: center;
          padding: 80px 24px;
        }
        
        .detail-hero {
          position: relative;
          height: 500px;
          overflow: hidden;
        }
        
        .hero-image-container {
          position: absolute;
          inset: 0;
        }
        
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%);
        }
        
        .hero-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 32px;
          color: white;
        }
        
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.8);
          font-size: 14px;
          margin-bottom: 16px;
          transition: var(--transition);
        }
        
        .back-link:hover {
          color: white;
        }
        
        .unesco-badge-large {
          display: inline-block;
          background: var(--gold);
          color: white;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 12px;
        }
        
        .hero-content h1 {
          font-size: 42px;
          margin-bottom: 8px;
        }
        
        .hero-content .location {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          opacity: 0.9;
          margin-bottom: 16px;
        }
        
        .hero-meta {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .rating {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .rating-value {
          font-weight: 600;
          font-size: 18px;
        }
        
        .reviews {
          font-size: 14px;
          opacity: 0.8;
        }
        
        .era-badge {
          background: rgba(255,255,255,0.2);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
        }
        
        .image-thumbnails {
          position: absolute;
          bottom: 16px;
          right: 32px;
          display: flex;
          gap: 8px;
        }
        
        .thumbnail {
          width: 60px;
          height: 45px;
          border-radius: 6px;
          overflow: hidden;
          opacity: 0.6;
          transition: var(--transition);
          border: 2px solid transparent;
        }
        
        .thumbnail.active {
          opacity: 1;
          border-color: white;
        }
        
        .thumbnail:hover {
          opacity: 1;
        }
        
        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .action-bar {
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .action-left {
          display: flex;
          gap: 12px;
        }
        
        .tabs-container {
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .tabs {
          display: flex;
          gap: 8px;
          padding: 0 32px;
        }
        
        .tab {
          padding: 16px 24px;
          font-size: 15px;
          font-weight: 500;
          color: var(--text-secondary);
          background: none;
          border-bottom: 3px solid transparent;
          transition: var(--transition);
        }
        
        .tab:hover {
          color: var(--text-primary);
        }
        
        .tab.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }
        
        .tab-content {
          padding: 32px;
          background: var(--background);
        }
        
        .content-grid {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 32px;
        }
        
        .content-section {
          margin-bottom: 32px;
        }
        
        .content-section h2 {
          font-size: 24px;
          margin-bottom: 16px;
        }
        
        .content-section h3 {
          font-size: 18px;
          margin-bottom: 12px;
        }
        
        .content-section p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 15px;
        }
        
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        
        .highlight-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: var(--background-card);
          border-radius: var(--radius-sm);
          font-size: 14px;
        }
        
        .highlight-icon {
          color: var(--primary);
        }
        
        .info-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .info-card h4 {
          margin-bottom: 16px;
          font-size: 16px;
        }
        
        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border);
        }
        
        .info-item:last-child {
          border-bottom: none;
        }
        
        .info-item .label {
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .info-item .value {
          font-weight: 600;
          font-size: 14px;
        }
        
        .visit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .visit-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          text-align: center;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .visit-icon {
          color: var(--primary);
          margin-bottom: 12px;
        }
        
        .visit-card h4 {
          font-size: 15px;
          margin-bottom: 8px;
        }
        
        .visit-card p {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .map-placeholder {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 48px;
          text-align: center;
          color: var(--text-secondary);
        }
        
        .map-placeholder svg {
          color: var(--primary);
          margin-bottom: 12px;
        }
        
        .related-section {
          padding: 48px 0;
          background: var(--background-card);
        }
        
        .related-section h2 {
          margin-bottom: 24px;
        }
        
        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .related-card {
          background: var(--background);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: var(--transition);
        }
        
        .related-card:hover {
          transform: translateY(-4px);
        }
        
        .related-card img {
          width: 100%;
          height: 150px;
          object-fit: cover;
        }
        
        .related-info {
          padding: 16px;
        }
        
        .related-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .related-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .detail-hero {
            height: 400px;
          }
          
          .hero-content h1 {
            font-size: 28px;
          }
          
          .tabs {
            padding: 0 16px;
            overflow-x: auto;
          }
          
          .tab {
            padding: 12px 16px;
            white-space: nowrap;
          }
          
          .tab-content {
            padding: 16px;
          }
          
          .content-grid {
            grid-template-columns: 1fr;
          }
          
          .visit-grid {
            grid-template-columns: 1fr;
          }
          
          .highlights-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

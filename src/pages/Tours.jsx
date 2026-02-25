import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, Star, Play, ChevronRight, Clock, 
  MapPin, Users, Filter
} from 'lucide-react';
import { tours } from '../data/mockData';

export default function Tours() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'Heritage', 'Spiritual', 'Adventure', 'Wildlife'];
  
  const filteredTours = selectedCategory === 'all' 
    ? tours 
    : tours.filter(tour => tour.category === selectedCategory);
  
  return (
    <div className="tours-page">
      <div className="page-header">
        <h1 className="page-title">Virtual Tours</h1>
        <p className="page-subtitle">Experience immersive guided tours of India's heritage sites</p>
      </div>
      
      {/* Category Filter */}
      <div className="filter-section">
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All Tours' : category}
            </button>
          ))}
        </div>
      </div>
      
      {/* Tours Grid */}
      <div className="page-content">
        <div className="tours-grid">
          {filteredTours.map((tour, index) => (
            <motion.div
              key={tour.id}
              className="tour-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/tours/${tour.id}`}>
                <div className="tour-image">
                  <img src={tour.image} alt={tour.name} />
                  <div className="tour-overlay">
                    <div className="play-button">
                      <Play size={32} fill="white" />
                    </div>
                  </div>
                  <span className="tour-category">{tour.category}</span>
                </div>
                
                <div className="tour-content">
                  <div className="tour-meta">
                    <span><Calendar size={14} /> {tour.duration}</span>
                    <span><Star size={14} fill="#FFD700" color="#FFD700" /> {tour.rating}</span>
                  </div>
                  
                  <h3>{tour.name}</h3>
                  <p className="tour-description">{tour.description}</p>
                  
                  <div className="tour-highlights">
                    {tour.highlights.slice(0, 3).map((highlight, i) => (
                      <span key={i} className="highlight-tag">{highlight}</span>
                    ))}
                  </div>
                  
                  <div className="tour-footer">
                    <div className="tour-price">
                      <span className="price-label">Starting from</span>
                      <span className="price-value">{tour.price}</span>
                    </div>
                    <button className="btn btn-primary">
                      Start Tour <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Why Choose Our Virtual Tours?</h2>
            <p>Experience heritage like never before</p>
          </motion.div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <MapPin size={28} />
              </div>
              <h3>Expert Guides</h3>
              <p>Learn from certified tour guides with in-depth knowledge</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Clock size={28} />
              </div>
              <h3>Flexible Schedule</h3>
              <p>Tour at your own pace, anytime, anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={28} />
              </div>
              <h3>Interactive Experience</h3>
              <p>Engage with 360° views and live Q&A sessions</p>
            </div>
          </div>
        </div>
      </section>
      
      <style>{`
        .tours-page {
          min-height: 100vh;
        }
        
        .page-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin-top: 8px;
        }
        
        .filter-section {
          padding: 20px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .category-filters {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .category-btn {
          padding: 10px 20px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 500;
          background: var(--background);
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .category-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .category-btn.active {
          background: var(--primary);
          color: white;
        }
        
        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 28px;
        }
        
        .tour-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .tour-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px var(--shadow-strong);
        }
        
        .tour-image {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        
        .tour-card:hover .tour-image img {
          transform: scale(1.1);
        }
        
        .tour-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        
        .tour-card:hover .tour-overlay {
          opacity: 1;
        }
        
        .play-button {
          width: 72px;
          height: 72px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transform: scale(0.8);
          transition: var(--transition);
        }
        
        .tour-card:hover .play-button {
          transform: scale(1);
        }
        
        .tour-category {
          position: absolute;
          top: 16px;
          left: 16px;
          background: var(--primary);
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .tour-content {
          padding: 24px;
        }
        
        .tour-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .tour-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .tour-content h3 {
          font-size: 20px;
          margin-bottom: 8px;
        }
        
        .tour-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 16px;
        }
        
        .tour-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .highlight-tag {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 12px;
        }
        
        .tour-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }
        
        .tour-price {
          display: flex;
          flex-direction: column;
        }
        
        .price-label {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .price-value {
          font-size: 22px;
          font-weight: 700;
          color: var(--primary);
          font-family: var(--font-heading);
        }
        
        .features-section {
          padding: 80px 0;
          background: var(--background-card);
        }
        
        .features-section .section-header {
          text-align: center;
          margin-bottom: 48px;
        }
        
        .features-section h2 {
          margin-bottom: 8px;
        }
        
        .features-section p {
          color: var(--text-secondary);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        
        .feature-card {
          text-align: center;
          padding: 32px;
          background: var(--background);
          border-radius: var(--radius-md);
        }
        
        .feature-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 153, 51, 0.1) 100%);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          color: var(--primary);
        }
        
        .feature-card h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .feature-card p {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .tours-grid {
            grid-template-columns: 1fr;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

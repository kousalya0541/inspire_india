import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, MapPin, Compass, ArrowRight, Star, 
  Calendar, Users, BookOpen, Play
} from 'lucide-react';
import { monuments, tours, categories } from '../data/mockData';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const featuredMonuments = monuments.slice(0, 4);
  const featuredTours = tours.slice(0, 3);
  
  const stats = [
    { label: 'Monuments', value: '500+', icon: MapPin },
    { label: 'Virtual Tours', value: '50+', icon: Compass },
    { label: 'Active Users', value: '10K+', icon: Users },
    { label: 'Articles', value: '1000+', icon: BookOpen },
  ];
  
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Discover the <span className="text-highlight">Rich Heritage</span> of India
            </h1>
            <p className="hero-subtitle">
              Explore ancient monuments, majestic palaces, and sacred temples through immersive virtual tours and detailed cultural information.
            </p>
            
            <div className="hero-search">
              <div className="search-box">
                <Search size={20} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search monuments, places, or historical sites..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-primary search-btn">
                  Explore
                </button>
              </div>
            </div>
            
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <stat.icon size={24} className="stat-icon" />
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Explore by Category</h2>
            <p>Discover India's heritage through different categories</p>
          </motion.div>
          
          <div className="categories-grid">
            {categories.slice(1).map((category, index) => (
              <motion.div
                key={category.id}
                className="category-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <Link to={`/monuments?category=${category.id}`}>
                  <div className="category-icon">
                    <MapPin size={28} />
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.count} monuments</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Monuments */}
      <section className="featured-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2>Featured Monuments</h2>
              <p>Explore India's most iconic historical sites</p>
            </div>
            <Link to="/monuments" className="btn btn-outline">
              View All <ArrowRight size={18} />
            </Link>
          </motion.div>
          
          <div className="monuments-grid">
            {featuredMonuments.map((monument, index) => (
              <motion.div
                key={monument.id}
                className="monument-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/monuments/${monument.id}`}>
                  <div className="monument-image">
                    <img src={monument.image} alt={monument.name} />
                    {monument.isUNESCO && (
                      <span className="unesco-badge">UNESCO</span>
                    )}
                  </div>
                  <div className="monument-content">
                    <div className="monument-rating">
                      <Star size={14} fill="#FFD700" color="#FFD700" />
                      <span>{monument.rating}</span>
                      <span className="reviews">({monument.reviews.toLocaleString()})</span>
                    </div>
                    <h3>{monument.name}</h3>
                    <p className="monument-location">
                      <MapPin size={14} />
                      {monument.location}
                    </p>
                    <p className="monument-era">{monument.era}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Virtual Tours */}
      <section className="tours-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2>Virtual Tours</h2>
              <p>Experience immersive guided tours from anywhere</p>
            </div>
            <Link to="/tours" className="btn btn-outline">
              View All Tours <ArrowRight size={18} />
            </Link>
          </motion.div>
          
          <div className="tours-grid">
            {featuredTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                className="tour-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/tours/${tour.id}`}>
                  <div className="tour-image">
                    <img src={tour.image} alt={tour.name} />
                    <div className="tour-overlay">
                      <Play size={48} />
                    </div>
                    <span className="tour-category">{tour.category}</span>
                  </div>
                  <div className="tour-content">
                    <div className="tour-meta">
                      <span><Calendar size={14} /> {tour.duration}</span>
                      <span><Star size={14} fill="#FFD700" color="#FFD700" /> {tour.rating}</span>
                    </div>
                    <h3>{tour.name}</h3>
                    <p>{tour.description}</p>
                    <div className="tour-price">
                      <span className="price">{tour.price}</span>
                      <span className="btn btn-primary btn-sm">Start Tour</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="cta-content">
              <h2>Ready to Explore?</h2>
              <p>Join thousands of cultural enthusiasts discovering India's rich heritage</p>
              <div className="cta-buttons">
                <Link to="/monuments" className="btn btn-primary">
                  Browse Monuments
                </Link>
                <Link to="/tours" className="btn btn-secondary">
                  Take a Virtual Tour
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      <style>{`
        .home-page {
          min-height: 100vh;
        }
        
        /* Hero Section */
        .hero-section {
          position: relative;
          padding: 80px 24px;
          overflow: hidden;
        }
        
        .hero-background {
          position: absolute;
          inset: 0;
          z-index: -1;
        }
        
        .hero-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FFF8F0 0%, #FFE4C4 50%, #FFDAB9 100%);
        }
        
        .hero-pattern {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%238B4513' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
        
        .hero-content {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }
        
        .hero-title {
          font-size: 56px;
          line-height: 1.1;
          margin-bottom: 20px;
          color: var(--text-primary);
        }
        
        .text-highlight {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.7;
        }
        
        .hero-search {
          margin-bottom: 48px;
        }
        
        .search-box {
          display: flex;
          align-items: center;
          background: var(--background-card);
          border-radius: 60px;
          padding: 8px;
          box-shadow: 0 8px 30px rgba(139, 69, 19, 0.15);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .search-icon {
          padding-left: 20px;
          color: var(--text-light);
        }
        
        .search-box input {
          flex: 1;
          padding: 12px 16px;
          font-size: 15px;
          background: transparent;
        }
        
        .search-btn {
          border-radius: 50px;
          padding: 12px 28px;
        }
        
        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 48px;
        }
        
        .stat-item {
          text-align: center;
        }
        
        .stat-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Sections */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 32px;
        }
        
        .section-header h2 {
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        
        .section-header p {
          color: var(--text-secondary);
        }
        
        .categories-section,
        .featured-section,
        .tours-section,
        .cta-section {
          padding: 80px 0;
        }
        
        .featured-section {
          background: var(--background-card);
        }
        
        /* Categories Grid */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .category-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 28px 20px;
          text-align: center;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
          cursor: pointer;
        }
        
        .category-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px var(--shadow-strong);
        }
        
        .category-icon {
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
        
        .category-card h3 {
          font-size: 16px;
          margin-bottom: 4px;
        }
        
        .category-card p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Monuments Grid */
        .monuments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        
        .monument-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .monument-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px var(--shadow-strong);
        }
        
        .monument-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        
        .monument-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .monument-card:hover .monument-image img {
          transform: scale(1.1);
        }
        
        .unesco-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: var(--gold);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .monument-content {
          padding: 20px;
        }
        
        .monument-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .monument-rating span:first-of-type {
          font-weight: 600;
        }
        
        .reviews {
          color: var(--text-secondary);
          font-size: 13px;
        }
        
        .monument-content h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .monument-location {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        
        .monument-era {
          font-size: 12px;
          color: var(--primary);
        }
        
        /* Tours Grid */
        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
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
          height: 200px;
          overflow: hidden;
        }
        
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .tour-card:hover .tour-image img {
          transform: scale(1.1);
        }
        
        .tour-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          opacity: 0;
          transition: var(--transition);
        }
        
        .tour-card:hover .tour-overlay {
          opacity: 1;
        }
        
        .tour-category {
          position: absolute;
          top: 12px;
          left: 12px;
          background: var(--primary);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .tour-content {
          padding: 20px;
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
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .tour-content p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 16px;
          line-height: 1.5;
        }
        
        .tour-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .price {
          font-size: 20px;
          font-weight: 700;
          color: var(--primary);
          font-family: var(--font-heading);
        }
        
        .btn-sm {
          padding: 8px 16px;
          font-size: 13px;
        }
        
        /* CTA Section */
        .cta-card {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          border-radius: var(--radius-lg);
          padding: 60px;
          text-align: center;
          color: white;
        }
        
        .cta-content h2 {
          color: white;
          margin-bottom: 12px;
        }
        
        .cta-content p {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 24px;
          font-size: 16px;
        }
        
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 16px;
        }
        
        .cta-buttons .btn-primary {
          background: white;
          color: var(--primary);
        }
        
        .cta-buttons .btn-secondary {
          background: var(--secondary);
          color: var(--text-primary);
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 36px;
          }
          
          .hero-subtitle {
            font-size: 16px;
          }
          
          .hero-stats {
            flex-wrap: wrap;
            gap: 24px;
          }
          
          .search-box {
            flex-direction: column;
            border-radius: var(--radius-md);
            gap: 8px;
            padding: 12px;
          }
          
          .search-box input {
            width: 100%;
            text-align: center;
          }
          
          .search-btn {
            width: 100%;
            border-radius: var(--radius-sm);
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          
          .cta-card {
            padding: 40px 24px;
          }
          
          .cta-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}

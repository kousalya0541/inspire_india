import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, Filter, MapPin, Star, Grid, List,
  ChevronDown, X
} from 'lucide-react';
import { monuments, categories, regions, eras } from '../data/mockData';

export default function Monuments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedEra, setSelectedEra] = useState('All Eras');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const filteredMonuments = useMemo(() => {
    return monuments.filter(monument => {
      const matchesSearch = monument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        monument.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        monument.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || 
        monument.category.toLowerCase().includes(selectedCategory.toLowerCase());
      
      const matchesRegion = selectedRegion === 'All Regions' || 
        monument.state.includes(selectedRegion.replace('India', '').trim());
      
      const matchesEra = selectedEra === 'All Eras' || 
        monument.era.includes(selectedEra.split('(')[0].trim());
      
      return matchesSearch && matchesCategory && matchesRegion && matchesEra;
    });
  }, [searchTerm, selectedCategory, selectedRegion, selectedEra]);
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedRegion('All Regions');
    setSelectedEra('All Eras');
  };
  
  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedRegion !== 'All Regions',
    selectedEra !== 'All Eras'
  ].filter(Boolean).length;
  
  return (
    <div className="monuments-page">
      <div className="page-header">
        <h1 className="page-title">Explore Monuments</h1>
        <div className="header-actions">
          <button 
            className="btn btn-outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} />
            Filters
            {activeFiltersCount > 0 && (
              <span className="filter-badge">{activeFiltersCount}</span>
            )}
          </button>
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <Grid size={18} />
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="search-section">
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search monuments, locations, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => setSearchTerm('')}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>
      
      {/* Filters Panel */}
      {showFilters && (
        <motion.div 
          className="filters-panel"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="filters-grid">
            <div className="filter-group">
              <label>Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Region</label>
              <select 
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
              >
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Era</label>
              <select 
                value={selectedEra}
                onChange={(e) => setSelectedEra(e.target.value)}
              >
                {eras.map(era => (
                  <option key={era} value={era}>{era}</option>
                ))}
              </select>
            </div>
            
            <button className="btn btn-ghost clear-filters" onClick={clearFilters}>
              Clear All
            </button>
          </div>
        </motion.div>
      )}
      
      {/* Results */}
      <div className="page-content">
        <div className="results-info">
          <span>Showing {filteredMonuments.length} monuments</span>
        </div>
        
        {filteredMonuments.length === 0 ? (
          <div className="empty-state">
            <MapPin size={64} className="empty-icon" />
            <h3>No monuments found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="btn btn-primary" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`monuments-${viewMode}`}>
            {filteredMonuments.map((monument, index) => (
              <motion.div
                key={monument.id}
                className={`monument-item ${viewMode}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/monuments/${monument.id}`}>
                  <div className="monument-image">
                    <img src={monument.image} alt={monument.name} />
                    {monument.isUNESCO && <span className="unesco-badge">UNESCO</span>}
                    <span className="category-badge">{monument.category}</span>
                  </div>
                  <div className="monument-info">
                    <div className="monument-rating">
                      <Star size={14} fill="#FFD700" color="#FFD700" />
                      <span>{monument.rating}</span>
                      <span>({monument.reviews.toLocaleString()})</span>
                    </div>
                    <h3>{monument.name}</h3>
                    <p className="location">
                      <MapPin size={14} />
                      {monument.location}
                    </p>
                    <p className="era">{monument.era}</p>
                    <p className="description">{monument.description.slice(0, 120)}...</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      
      <style>{`
        .monuments-page {
          min-height: 100vh;
        }
        
        .header-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .filter-badge {
          background: var(--primary);
          color: white;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 10px;
          margin-left: 4px;
        }
        
        .view-toggle {
          display: flex;
          background: var(--background);
          border-radius: var(--radius-sm);
          padding: 4px;
        }
        
        .view-btn {
          padding: 8px 12px;
          border-radius: 6px;
          background: transparent;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .view-btn.active {
          background: var(--background-card);
          color: var(--primary);
          box-shadow: 0 2px 8px var(--shadow);
        }
        
        .search-section {
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .search-container {
          max-width: 600px;
          margin: 0;
          position: relative;
        }
        
        .search-container .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }
        
        .search-input {
          width: 100%;
          padding: 14px 48px;
          background: var(--background);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          font-size: 15px;
          transition: var(--transition);
        }
        
        .search-input:focus {
          border-color: var(--primary);
        }
        
        .clear-search {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          color: var(--text-light);
          padding: 4px;
        }
        
        .clear-search:hover {
          color: var(--text-primary);
        }
        
        .filters-panel {
          padding: 24px 32px;
          background: var(--background);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
        }
        
        .filters-grid {
          display: flex;
          gap: 20px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        
        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
          min-width: 200px;
        }
        
        .filter-group label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }
        
        .filter-group select {
          padding: 10px 14px;
          background: var(--background-card);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          font-size: 14px;
          cursor: pointer;
        }
        
        .clear-filters {
          color: var(--error);
        }
        
        .results-info {
          margin-bottom: 20px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .empty-state {
          text-align: center;
          padding: 80px 24px;
        }
        
        .empty-icon {
          color: var(--text-light);
          margin-bottom: 16px;
        }
        
        .empty-state h3 {
          margin-bottom: 8px;
        }
        
        .empty-state p {
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        
        /* Grid View */
        .monuments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        
        .monument-item.grid .monument-image {
          height: 220px;
        }
        
        .monument-item.grid .monument-info {
          padding: 20px;
        }
        
        /* List View */
        .monuments-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .monument-item.list {
          display: flex;
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .monument-item.list .monument-image {
          width: 280px;
          flex-shrink: 0;
        }
        
        .monument-item.list .monument-info {
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .monument-item.list .description {
          display: block;
        }
        
        /* Common Styles */
        .monument-item {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .monument-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px var(--shadow-strong);
        }
        
        .monument-item a {
          display: block;
        }
        
        .monument-item .monument-image {
          position: relative;
          overflow: hidden;
        }
        
        .monument-item .monument-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .monument-item:hover .monument-image img {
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
        
        .category-badge {
          position: absolute;
          bottom: 12px;
          left: 12px;
          background: rgba(0, 0, 0, 0.6);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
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
        
        .monument-info h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .location {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        
        .era {
          font-size: 12px;
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        
        @media (max-width: 768px) {
          .filters-panel {
            padding: 16px;
          }
          
          .filters-grid {
            flex-direction: column;
          }
          
          .filter-group {
            width: 100%;
          }
          
          .monument-item.list {
            flex-direction: column;
          }
          
          .monument-item.list .monument-image {
            width: 100%;
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
}

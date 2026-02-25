import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, MapPin, Compass, MessageSquare, 
  Settings, LogOut, Menu, X, Crown,
  PenTool, Headphones, User, Bell
} from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const getRoleLabel = (role) => {
    switch (role) {
      case ROLES.ADMIN: return 'Admin';
      case ROLES.CULTURAL_ENTHUSIAST: return 'Cultural Enthusiast';
      case ROLES.CONTENT_CREATOR: return 'Content Creator';
      case ROLES.TOUR_GUIDE: return 'Tour Guide';
      default: return 'User';
    }
  };
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home', roles: [ROLES.ADMIN, ROLES.CULTURAL_ENTHUSIAST, ROLES.CONTENT_CREATOR, ROLES.TOUR_GUIDE] },
    { path: '/monuments', icon: MapPin, label: 'Monuments', roles: [ROLES.ADMIN, ROLES.CULTURAL_ENTHUSIAST, ROLES.CONTENT_CREATOR, ROLES.TOUR_GUIDE] },
    { path: '/tours', icon: Compass, label: 'Virtual Tours', roles: [ROLES.ADMIN, ROLES.CULTURAL_ENTHUSIAST, ROLES.CONTENT_CREATOR, ROLES.TOUR_GUIDE] },
    { path: '/discussions', icon: MessageSquare, label: 'Discussions', roles: [ROLES.ADMIN, ROLES.CULTURAL_ENTHUSIAST, ROLES.CONTENT_CREATOR, ROLES.TOUR_GUIDE] },
    { path: '/admin', icon: Crown, label: 'Admin Dashboard', roles: [ROLES.ADMIN] },
    { path: '/content-creator', icon: PenTool, label: 'Content Creator', roles: [ROLES.CONTENT_CREATOR, ROLES.ADMIN] },
    { path: '/tour-guide', icon: Headphones, label: 'Tour Guide Studio', roles: [ROLES.TOUR_GUIDE, ROLES.ADMIN] },
  ];
  
  const filteredNavItems = navItems.filter(item => 
    user && item.roles.includes(user.role)
  );
  
  return (
    <div className="main-layout">
      {/* Mobile Menu Toggle */}
      <button 
        className="menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <MapPin size={24} />
            </div>
            <div>
              <div className="logo-text">Bharat Heritage</div>
              <div className="logo-subtitle">Explore India's Glory</div>
            </div>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-title">Main Menu</div>
            {filteredNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
                end={item.path === '/'}
              >
                <item.icon size={20} />
                {item.label}
              </NavLink>
            ))}
          </div>
          
          {user?.role === ROLES.ADMIN && (
            <div className="nav-section">
              <div className="nav-section-title">Quick Switch Role</div>
              {Object.values(ROLES).map((role) => (
                <div 
                  key={role}
                  className={`nav-item ${user.role === role ? 'active' : ''}`}
                  onClick={() => switchRole(role)}
                >
                  {role === ROLES.ADMIN && <Crown size={18} />}
                  {role === ROLES.CULTURAL_ENTHUSIAST && <User size={18} />}
                  {role === ROLES.CONTENT_CREATOR && <PenTool size={18} />}
                  {role === ROLES.TOUR_GUIDE && <Headphones size={18} />}
                  {getRoleLabel(role)}
                </div>
              ))}
            </div>
          )}
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-info">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'} 
              alt={user?.name}
              className="user-avatar"
            />
            <div className="user-details">
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{getRoleLabel(user?.role)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <NavLink to="/profile" className="btn btn-ghost" style={{ flex: 1, padding: '8px' }}>
              <Settings size={16} />
            </NavLink>
            <button 
              className="btn btn-ghost" 
              style={{ flex: 1, padding: '8px', color: 'var(--error)' }}
              onClick={handleLogout}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

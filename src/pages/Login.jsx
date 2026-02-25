import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Mail, Lock, User, Crown, PenTool, Headphones, Heart } from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLES.CULTURAL_ENTHUSIAST);
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const roles = [
    { 
      id: ROLES.ADMIN, 
      label: 'Admin', 
      icon: Crown, 
      description: 'Manage content and users',
      color: '#8B4513'
    },
    { 
      id: ROLES.CULTURAL_ENTHUSIAST, 
      label: 'Cultural Enthusiast', 
      icon: Heart, 
      description: 'Explore and learn about heritage',
      color: '#FF9933'
    },
    { 
      id: ROLES.CONTENT_CREATOR, 
      label: 'Content Creator', 
      icon: PenTool, 
      description: 'Create educational content',
      color: '#138808'
    },
    { 
      id: ROLES.TOUR_GUIDE, 
      label: 'Tour Guide', 
      icon: Headphones, 
      description: 'Host virtual tours',
      color: '#D4AF37'
    },
  ];
  
  const handleLogin = (e) => {
    e.preventDefault();
    login(email || 'user@heritage.in', selectedRole);
    navigate('/');
  };
  
  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-pattern"></div>
      </div>
      
      <motion.div 
        className="login-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="login-header">
          <div className="login-logo">
            <div className="login-logo-icon">
              <MapPin size={32} />
            </div>
            <h1>Bharat Heritage</h1>
            <p>Explore India's Magnificent Heritage</p>
          </div>
        </div>
        
        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input
                type="email"
                className="input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          
          <div className="input-group">
            <label className="input-label">Select Your Role</label>
            <div className="role-grid">
              {roles.map((role) => (
                <motion.div
                  key={role.id}
                  className={`role-card ${selectedRole === role.id ? 'selected' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ 
                    '--role-color': role.color,
                    borderColor: selectedRole === role.id ? role.color : 'var(--border)'
                  }}
                >
                  <role.icon size={24} style={{ color: role.color }} />
                  <span className="role-label">{role.label}</span>
                  <span className="role-description">{role.description}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.button
            type="submit"
            className="btn btn-primary login-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Heritage
          </motion.button>
          
          <p className="login-note">
            This is a demo application. Select any role to explore.
          </p>
        </form>
      </motion.div>
      
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
        }
        
        .login-background {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FFF8F0 0%, #FFE4C4 50%, #FFDAB9 100%);
        }
        
        .login-pattern {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B4513' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        
        .login-container {
          background: var(--background-card);
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(139, 69, 19, 0.2);
          padding: 48px;
          width: 100%;
          max-width: 520px;
          position: relative;
          z-index: 1;
        }
        
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        
        .login-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        
        .login-logo-icon {
          width: 72px;
          height: 72px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 8px 24px rgba(139, 69, 19, 0.3);
        }
        
        .login-logo h1 {
          font-size: 28px;
          color: var(--primary);
        }
        
        .login-logo p {
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .input-with-icon {
          position: relative;
        }
        
        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }
        
        .input-with-icon .input {
          padding-left: 48px;
        }
        
        .role-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        
        .role-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 16px;
          border: 2px solid var(--border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: var(--transition);
          text-align: center;
          background: var(--background);
        }
        
        .role-card.selected {
          background: rgba(139, 69, 19, 0.08);
        }
        
        .role-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .role-description {
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.3;
        }
        
        .login-btn {
          width: 100%;
          padding: 16px;
          font-size: 16px;
          font-weight: 600;
        }
        
        .login-note {
          text-align: center;
          font-size: 12px;
          color: var(--text-light);
        }
        
        @media (max-width: 480px) {
          .login-container {
            padding: 32px 24px;
          }
          
          .role-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

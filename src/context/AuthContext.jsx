import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const mockUsers = [
  { id: 1, name: 'Admin User', email: 'admin@heritage.in', role: 'admin', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 2, name: 'Priya Sharma', email: 'priya@heritage.in', role: 'cultural_enthusiast', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 3, name: 'Rajesh Kumar', email: 'rajesh@heritage.in', role: 'content_creator', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 4, name: 'Amit Patel', email: 'amit@heritage.in', role: 'tour_guide', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('heritage_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email, role) => {
    const mockUser = mockUsers.find(u => u.role === role) || mockUsers[0];
    const loggedInUser = { ...mockUser, email };
    setUser(loggedInUser);
    localStorage.setItem('heritage_user', JSON.stringify(loggedInUser));
    return loggedInUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('heritage_user');
  };

  const switchRole = (newRole) => {
    if (user) {
      const newUser = { ...user, role: newRole };
      setUser(newUser);
      localStorage.setItem('heritage_user', JSON.stringify(newUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const ROLES = {
  ADMIN: 'admin',
  CULTURAL_ENTHUSIAST: 'cultural_enthusiast',
  CONTENT_CREATOR: 'content_creator',
  TOUR_GUIDE: 'tour_guide',
};

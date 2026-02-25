import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, ROLES } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Monuments from './pages/Monuments';
import MonumentDetail from './pages/MonumentDetail';
import Tours from './pages/Tours';
import VirtualTour from './pages/VirtualTour';
import Discussions from './pages/Discussions';
import AdminDashboard from './pages/AdminDashboard';
import ContentCreator from './pages/ContentCreator';
import TourGuide from './pages/TourGuide';
import Profile from './pages/Profile';
import './App.css';

function ProtectedRoute({ children, allowedRoles }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={
        user ? <Navigate to="/" replace /> : <Login />
      } />
      
      <Route path="/" element={
        <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.CULTURAL_ENTHUSIAST, ROLES.CONTENT_CREATOR, ROLES.TOUR_GUIDE]}>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Home />} />
        <Route path="monuments" element={<Monuments />} />
        <Route path="monuments/:id" element={<MonumentDetail />} />
        <Route path="tours" element={<Tours />} />
        <Route path="tours/:id" element={<VirtualTour />} />
        <Route path="discussions" element={<Discussions />} />
        <Route path="profile" element={<Profile />} />
        
        {/* Admin Routes */}
        <Route path="admin" element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        
        {/* Content Creator Routes */}
        <Route path="content-creator" element={
          <ProtectedRoute allowedRoles={[ROLES.CONTENT_CREATOR, ROLES.ADMIN]}>
            <ContentCreator />
          </ProtectedRoute>
        } />
        
        {/* Tour Guide Routes */}
        <Route path="tour-guide" element={
          <ProtectedRoute allowedRoles={[ROLES.TOUR_GUIDE, ROLES.ADMIN]}>
            <TourGuide />
          </ProtectedRoute>
        } />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;

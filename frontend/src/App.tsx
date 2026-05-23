import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Sessions from './pages/Sessions';
import BookSession from './pages/BookSession';
import Reclamations from './pages/Reclamations';
import AdminDashboard from './pages/AdminDashboard';
import LandingPage from './pages/LandingPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRole?: 'STUDENT' | 'ADMIN' }> = ({ children, allowedRole }) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/login" />;
  
  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to={user?.role === 'ADMIN' ? '/admin' : '/dashboard'} />;
  }
  
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/search" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <Search />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/sessions" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <Sessions />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/book/:competenceId/:tutorId" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <BookSession />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/reclamations" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <Reclamations />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;

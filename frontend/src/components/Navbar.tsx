import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, LogOut, Search, User, Clock, LayoutDashboard, AlertCircle, ShieldCheck } from 'lucide-react';
import NotificationBell from './NotificationBell';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => navigate(user?.role === 'ADMIN' ? '/admin' : '/dashboard')}
            >
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <BookOpen className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-gray-800">Skill Exchange</span>
            </div>
            
            <div className="hidden md:ml-8 md:flex md:space-x-4">
              {user?.role === 'STUDENT' && (
                <>
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </button>
                  <button 
                    onClick={() => navigate('/search')}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
                  >
                    <Search className="w-4 h-4" />
                    Find Skills
                  </button>
                  <button 
                    onClick={() => navigate('/sessions')}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
                  >
                    <Clock className="w-4 h-4" />
                    My Sessions
                  </button>
                  <button 
                    onClick={() => navigate('/reclamations')}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Support
                  </button>
                </>
              )}
              {user?.role === 'ADMIN' && (
                <button 
                  onClick={() => navigate('/admin')}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-purple-600 hover:text-purple-800 transition"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user && <NotificationBell />}
            <div 
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition"
              onClick={() => navigate('/profile')}
            >
              <div className="bg-gray-200 p-2 rounded-full">
                <User className="text-gray-600 w-4 h-4" />
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700">
                {user?.email.split('@')[0]}
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-600 transition"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

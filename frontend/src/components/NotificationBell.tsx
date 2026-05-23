import React, { useState, useEffect } from 'react';
import { Bell, MessageSquare, Calendar, Info, LifeBuoy, Settings } from 'lucide-react';
import api from '../api/client';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
  relatedId: number;
}

const NotificationBell: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000); // Poll every 10s for responsiveness
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = async (notif: Notification) => {
    try {
      if (!notif.read) {
        await api.put(`/notifications/${notif.id}/read`);
        setNotifications(notifications.map(n => n.id === notif.id ? { ...n, read: true } : n));
      }
      
      setShowDropdown(false);

      // Navigate based on type
      if (notif.type === 'MESSAGE') {
        navigate('/sessions');
      } else if (notif.type.startsWith('SESSION')) {
        navigate('/sessions');
      } else if (notif.type === 'SUPPORT') {
        navigate(user?.role === 'ADMIN' ? '/admin' : '/reclamations');
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'MESSAGE': return <MessageSquare className="w-4 h-4 text-blue-500" />;
      case 'SESSION_REQUEST': return <Calendar className="w-4 h-4 text-green-500" />;
      case 'SESSION_UPDATE': return <Info className="w-4 h-4 text-purple-500" />;
      case 'SUPPORT': return <LifeBuoy className="w-4 h-4 text-orange-500" />;
      case 'SYSTEM': return <Settings className="w-4 h-4 text-gray-500" />;
      default: return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setShowDropdown(!showDropdown)}
        className="p-2 text-gray-400 hover:text-blue-600 transition relative"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border z-50 overflow-hidden">
          <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
            <h3 className="font-semibold text-gray-700">Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={async () => {
                  await api.put('/notifications/read-all');
                  setNotifications(notifications.map(n => ({ ...n, read: true })));
                }}
                className="text-xs text-blue-600 hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm">
                Pas de nouvelles notifications
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-4 border-b hover:bg-gray-50 transition cursor-pointer ${!notif.read ? 'bg-blue-50/30' : ''}`}
                  onClick={() => handleNotificationClick(notif)}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {getIcon(notif.type)}
                    <span className="font-semibold text-xs text-gray-800 uppercase tracking-wider">
                      {notif.title}
                    </span>
                    <span className="ml-auto text-[10px] text-gray-400">
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{notif.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;

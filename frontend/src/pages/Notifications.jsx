import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiBell, FiCheck } from 'react-icons/fi';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: 1 } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(notifications.map(n => ({ ...n, is_read: 1 })));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FiBell className="text-sky-500" /> Notifications
          </h1>
          <p className="text-gray-500 text-sm mt-1">Stay updated with your appointments and health records.</p>
        </div>
        <button 
          onClick={markAllAsRead} 
          className="text-sm font-semibold text-sky-600 hover:text-sky-700 bg-sky-50 px-4 py-2 rounded-lg transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {notifications.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"><FiBell /></div>
            <p className="text-gray-500 font-medium">You have no notifications right now.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {notifications.map(notif => (
              <div key={notif.id} className={`p-6 flex gap-4 transition-colors ${notif.is_read ? 'bg-white' : 'bg-sky-50/30'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notif.is_read ? 'bg-gray-100 text-gray-500' : 'bg-sky-100 text-sky-500'}`}>
                  <FiBell />
                </div>
                <div className="flex-1">
                  <p className={`text-sm ${notif.is_read ? 'text-gray-600' : 'text-gray-900 font-semibold'} mb-1`}>
                    {notif.message}
                  </p>
                  <p className="text-xs text-gray-400">{new Date(notif.created_at).toLocaleString()}</p>
                </div>
                {!notif.is_read && (
                  <button onClick={() => markAsRead(notif.id)} className="shrink-0 text-sky-500 hover:text-sky-600 p-2" title="Mark as read">
                    <FiCheck className="text-xl" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [liveNotification, setLiveNotification] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    const token = localStorage.getItem('accessToken');
    const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

    socketRef.current = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
    });

    socketRef.current.on('notification', (notification) => {
      setUnreadCount((c) => c + 1);
      setLiveNotification(notification);
      setTimeout(() => setLiveNotification(null), 5000);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [user]);

  const decrementUnread = () => setUnreadCount((c) => Math.max(0, c - 1));
  const clearUnread = () => setUnreadCount(0);
  const setInitialUnread = (count) => setUnreadCount(count);

  return (
    <NotificationContext.Provider
      value={{ unreadCount, liveNotification, decrementUnread, clearUnread, setInitialUnread }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
};

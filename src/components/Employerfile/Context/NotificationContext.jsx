import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const NotificationContext = createContext(null);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotifications();
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const count = notifications.filter((n) => !n.read).length;
    setUnreadCount(count);
  }, [notifications]);

  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true);
      const response = await mockFetchNotificationsAPI();
      if (response.success) {
        setNotifications(response.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (notificationId) => {
    try {
      const response = await mockMarkAsReadAPI(notificationId);
      if (response.success) {
        setNotifications((prev) =>
          prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
        );
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      setLoading(true);
      const response = await mockMarkAllAsReadAPI();
      if (response.success) {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteNotification = useCallback(async (notificationId) => {
    try {
      const response = await mockDeleteNotificationAPI(notificationId);
      if (response.success) {
        setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const addNotification = useCallback((notification) => {
    setNotifications((prev) => [notification, ...prev]);
  }, []);

  const value = {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    addNotification,
    hasUnread: unreadCount > 0,
  };

  return (
    <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
  );
};

const mockFetchNotificationsAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          {
            id: 1,
            type: 'application',
            title: 'New Application',
            message: 'Sarah Johnson applied for Senior Frontend Developer',
            timestamp: new Date(Date.now() - 300000),
            read: false,
          },
          {
            id: 2,
            type: 'interview',
            title: 'Interview Scheduled',
            message: 'Interview with Michael Chen tomorrow at 2 PM',
            timestamp: new Date(Date.now() - 3600000),
            read: false,
          },
        ],
      });
    }, 800);
  });
};

const mockMarkAsReadAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 300);
  });
};

const mockMarkAllAsReadAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 500);
  });
};

const mockDeleteNotificationAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 300);
  });
};

export default NotificationContext;
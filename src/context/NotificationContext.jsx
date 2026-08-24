import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { emailTriggers, getEmailLogs } from '../services/emailService';

const NotificationContext = createContext();

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    title: 'Urgent Lab Result',
    message: 'Lipid panel for Eleanor Vance has been finalized by pathology.',
    timestamp: '5 mins ago',
    type: 'lab',
    read: false,
  },
  {
    id: 'NOTIF-2',
    title: 'New Appointment Scheduled',
    message: 'James Wilson booked Post-Op review with Dr. Julian Thorne.',
    timestamp: '25 mins ago',
    type: 'appointment',
    read: false,
  },
  {
    id: 'NOTIF-3',
    title: 'Pharmacy Stock Alert',
    message: 'Atorvastatin 20mg inventory has reached critical threshold (18 units).',
    timestamp: '1 hour ago',
    type: 'pharmacy',
    read: true,
  },
  {
    id: 'NOTIF-4',
    title: 'Payment Received',
    message: 'Invoice #INV-2025-101 for $60.00 marked as Paid.',
    timestamp: '2 hours ago',
    type: 'billing',
    read: true,
  },
];

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('medpulse_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [emailAuditLogs, setEmailAuditLogs] = useState(() => getEmailLogs());
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('medpulse_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.info('All notifications marked as read');
  };

  const clearNotifications = () => {
    setNotifications([]);
    toast.info('Notifications cleared');
  };

  const addNotification = (item) => {
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
      ...item,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Dispatch EmailJS notifications with feedback
  const triggerEmailNotification = async (triggerName, payload) => {
    if (emailTriggers[triggerName]) {
      try {
        const result = await emailTriggers[triggerName](payload);
        setEmailAuditLogs(getEmailLogs());
        toast.success(`Automated Email dispatched: ${result.log.subject}`, {
          icon: '📧',
        });
        addNotification({
          title: `Email Sent: ${result.log.type}`,
          message: `To: ${result.log.recipientEmail} (${result.log.subject})`,
          type: 'email',
        });
        return result;
      } catch (err) {
        console.error('Email trigger failed:', err);
        toast.error('Failed to dispatch notification email');
      }
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotifications,
        addNotification,
        triggerEmailNotification,
        emailAuditLogs,
        refreshEmailLogs: () => setEmailAuditLogs(getEmailLogs()),
        isEmailModalOpen,
        setIsEmailModalOpen,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

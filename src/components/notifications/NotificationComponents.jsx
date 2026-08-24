import React from 'react';
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Mail,
  Calendar,
  FlaskConical,
  Receipt,
  Pill,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { Modal, Button, Badge } from '../common/UIComponents';
import { formatDateTime } from '../../utils/formatters';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    setIsEmailModalOpen,
  } = useNotifications();

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-blue-500" />;
      case 'lab':
        return <FlaskConical className="w-4 h-4 text-purple-500" />;
      case 'billing':
        return <Receipt className="w-4 h-4 text-emerald-500" />;
      case 'pharmacy':
        return <Pill className="w-4 h-4 text-amber-500" />;
      case 'email':
        return <Mail className="w-4 h-4 text-cyan-500" />;
      default:
        return <Bell className="w-4 h-4 text-emerald-500" />;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <div className="absolute right-0 mt-2 w-96 max-w-[calc(100vw-2rem)] glass-dropdown rounded-2xl p-4 z-50 animate-slide-up border border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Notifications</h4>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-500 text-white">
                {unreadCount} new
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                title="Mark all as read"
                className="p-1 text-slate-400 hover:text-emerald-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
            )}
            {notifications.length > 0 && (
              <button
                onClick={clearNotifications}
                title="Clear all"
                className="p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 my-2">
          {notifications.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">
              <Bell className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2 opacity-50" />
              No new hospital alerts
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markAsRead(notif.id)}
                className={`py-3 px-2 flex items-start gap-3 transition-colors cursor-pointer rounded-xl ${
                  !notif.read
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{notif.title}</p>
                    <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
                {!notif.read && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2" />
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer EmailJS Log Link */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
          <button
            onClick={() => {
              onClose();
              setIsEmailModalOpen(true);
            }}
            className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5" /> View EmailJS Audit Logs
          </button>
          <span className="text-[10px] text-slate-400">MedPulse Alerts</span>
        </div>
      </div>
    </>
  );
};

export const EmailLogsModal = () => {
  const { emailAuditLogs, isEmailModalOpen, setIsEmailModalOpen } = useNotifications();

  return (
    <Modal
      isOpen={isEmailModalOpen}
      onClose={() => setIsEmailModalOpen(false)}
      title="EmailJS Automated Notification Audit Log"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          The table below records all automated triggers dispatched via the EmailJS service (Appointment Confirmations, Cancellations, Lab Results, Invoices, and Prescriptions).
        </p>

        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
          <div className="overflow-x-auto max-h-96">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 uppercase font-semibold text-slate-500">
                <tr>
                  <th className="p-3">Status</th>
                  <th className="p-3">Trigger Type</th>
                  <th className="p-3">Recipient</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Dispatched Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {emailAuditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No automated emails sent yet in this session.
                    </td>
                  </tr>
                ) : (
                  emailAuditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <ShieldCheck className="w-3 h-3" /> {log.status || 'Delivered'}
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{log.type}</td>
                      <td className="p-3">
                        <div className="font-medium text-slate-800 dark:text-slate-200">{log.recipientName}</div>
                        <div className="text-[10px] text-slate-400">{log.recipientEmail}</div>
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-300 max-w-xs truncate">{log.subject}</td>
                      <td className="p-3 text-slate-400 font-mono text-[10px]">{formatDateTime(log.timestamp)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="secondary" onClick={() => setIsEmailModalOpen(false)}>
            Close Logs
          </Button>
        </div>
      </div>
    </Modal>
  );
};

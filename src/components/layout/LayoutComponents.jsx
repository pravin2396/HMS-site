import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Calendar,
  FileText,
  FlaskConical,
  Receipt,
  Pill,
  MapPin,
  Settings,
  LogOut,
  Bell,
  Sun,
  Moon,
  Shield,
  Menu,
  X,
  Search,
  Activity,
  HeartPulse,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import { useHospital } from '../../context/HospitalContext';
import { NotificationDrawer, EmailLogsModal } from '../notifications/NotificationComponents';
import { Button } from '../common/UIComponents';
import { Avatar } from '../common/Avatar';

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Doctor', 'Receptionist', 'Nurse', 'Patient'] },
    { label: 'Patients', path: '/patients', icon: Users, roles: ['Admin', 'Doctor', 'Receptionist', 'Nurse'] },
    { label: 'Doctors', path: '/doctors', icon: UserCheck, roles: ['Admin', 'Doctor', 'Receptionist', 'Patient'] },
    { label: 'Appointments', path: '/appointments', icon: Calendar, roles: ['Admin', 'Doctor', 'Receptionist', 'Patient'] },
    { label: 'Prescriptions', path: '/prescriptions', icon: FileText, roles: ['Admin', 'Doctor', 'Patient'] },
    { label: 'Laboratory', path: '/laboratory', icon: FlaskConical, roles: ['Admin', 'Doctor', 'Nurse', 'Patient'] },
    { label: 'Billing & Invoices', path: '/billing', icon: Receipt, roles: ['Admin', 'Receptionist', 'Patient'] },
    { label: 'Pharmacy', path: '/pharmacy', icon: Pill, roles: ['Admin', 'Doctor', 'Receptionist'] },
    { label: 'Hospital Map & Branches', path: '/locations', icon: MapPin, roles: ['Admin', 'Doctor', 'Receptionist', 'Patient'] },
    { label: 'System Settings', path: '/settings', icon: Settings, roles: ['Admin'] },
  ];

  const filteredNav = navItems.filter((item) => !item.roles || item.roles.some((r) => hasRole(r)));

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 glass-header bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-glow-primary">
              <HeartPulse className="w-6 h-6 animate-pulse-subtle" />
            </div>
            <div>
              <h1 className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-tight">
                BioCore <span className="text-emerald-500 text-xs px-1.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 font-bold">HEALTH</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-medium">Enterprise Hospital System</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 lg:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="px-3 text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
            Main Operations
          </p>
          {filteredNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* User Card & Logout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
          <div className="flex items-center gap-3 p-2 rounded-xl mb-2">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size="sm"
              className="border border-slate-200 dark:border-slate-700 shadow-sm"
            />
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{user?.name}</p>
              <span className="inline-block text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                {user?.role}
              </span>
            </div>
          </div>
          <button
            onClick={() => {
              logout('Logged out successfully');
              navigate('/login');
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors border border-transparent hover:border-rose-200 dark:hover:border-rose-900"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export const Topbar = ({ onToggleSidebar }) => {
  const { user, switchRole } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { unreadCount } = useNotifications();
  const { handleResetData } = useHospital();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const location = useLocation();

  const roleOptions = ['Admin', 'Doctor', 'Receptionist', 'Patient'];

  // Dynamic breadcrumb label
  const pathName = location.pathname.replace('/', '').replace('-', ' ') || 'Dashboard';
  const pageTitle = pathName.charAt(0).toUpperCase() + pathName.slice(1);

  return (
    <header className="sticky top-0 z-30 h-16 glass-header bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between">
      {/* Left items: Menu button & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Hospital System /</span>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white capitalize">{pageTitle}</h2>
          </div>
        </div>
      </div>

      {/* Right items: Role Switcher, Reset Data, Notifications, Theme toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Instant Role Demo Switcher */}
        <div className="relative">
          <button
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 transition-colors shadow-sm"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden sm:inline">Role:</span>
            <span className="font-bold">{user?.role}</span>
            <ChevronDown className="w-3 h-3 ml-0.5 opacity-70" />
          </button>

          {isRoleMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsRoleMenuOpen(false)} />
              <div className="absolute right-0 mt-2 w-48 glass-dropdown rounded-2xl p-2 z-50 border border-slate-200 dark:border-slate-800 shadow-xl animate-slide-up">
                <p className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Test Role Perspectives
                </p>
                {roleOptions.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      switchRole(r);
                      setIsRoleMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl flex items-center justify-between transition-colors ${
                      user?.role === r
                        ? 'bg-emerald-500 text-white font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{r} View</span>
                    {user?.role === r && <span className="text-[10px]">Active</span>}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Reset Database Demo Button */}
        <button
          onClick={handleResetData}
          title="Reset database to default seed records"
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs hidden md:flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="text-xs">Reset DB</span>
        </button>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          title="Toggle Dark / Light mode"
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center shadow-sm animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>
          <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
        </div>
      </div>
    </header>
  );
};

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex transition-colors duration-200">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
      <EmailLogsModal />
    </div>
  );
};

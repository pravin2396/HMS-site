import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../components/common/UIComponents';

export const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, user, hasRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !hasRole(...allowedRoles)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center shadow-lg">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Role Access Restricted</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md">
            Your current role (<strong className="text-emerald-600">{user?.role}</strong>) does not have permission to view this section. Allowed roles: {allowedRoles.join(', ')}.
          </p>
        </div>
        <p className="text-[11px] text-slate-400">Tip: Use the top bar "Role" menu to switch to Admin, Doctor, or Receptionist mode.</p>
      </div>
    );
  }

  return <Outlet />;
};

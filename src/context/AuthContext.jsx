import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'react-toastify';
import { getCollection, STORAGE_KEYS } from '../services/api/mockDatabase';

const AuthContext = createContext();

const SESSION_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes of inactivity
const WARNING_TIMEOUT_MS = 13 * 60 * 1000; // 13 minutes warning

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('medpulse_current_user');
    return savedUser ? JSON.parse(savedUser) : {
      id: 'USR-ADMIN',
      name: 'Dr. Arthur Sterling',
      email: 'admin@medpulse.org',
      role: 'Admin',
      department: 'Chief Medical Administrator',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    };
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('medpulse_auth_token') || 'demo_jwt_token_medpulse_secure_2026';
  });

  const [loading, setLoading] = useState(false);
  const lastActivityRef = useRef(Date.now());
  const timerRef = useRef(null);

  // Auto Logout on Inactivity
  const logout = useCallback((reason = '') => {
    localStorage.removeItem('medpulse_current_user');
    localStorage.removeItem('medpulse_auth_token');
    setUser(null);
    setToken(null);
    if (reason) {
      toast.info(reason, { toastId: 'logout-reason' });
    }
  }, []);

  const resetInactivityTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
  }, []);

  useEffect(() => {
    const handleUserActivity = () => resetInactivityTimer();
    window.addEventListener('mousemove', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);
    window.addEventListener('click', handleUserActivity);
    window.addEventListener('scroll', handleUserActivity);

    // Inactivity checker interval
    timerRef.current = setInterval(() => {
      if (!user) return;
      const elapsed = Date.now() - lastActivityRef.current;
      if (elapsed > SESSION_TIMEOUT_MS) {
        logout('Session expired due to 15 minutes of inactivity.');
      } else if (elapsed > WARNING_TIMEOUT_MS && elapsed < WARNING_TIMEOUT_MS + 5000) {
        toast.warning('Your session will expire in 2 minutes due to inactivity.', {
          toastId: 'inactivity-warning',
          autoClose: 8000,
        });
      }
    }, 5000);

    return () => {
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      window.removeEventListener('click', handleUserActivity);
      window.removeEventListener('scroll', handleUserActivity);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [user, logout, resetInactivityTimer]);

  // Login handler
  const login = async (email, password, role = 'Admin') => {
    setLoading(true);
    // Simulate auth API call
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = getCollection(STORAGE_KEYS.USERS);
    let matched = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!matched) {
      matched = {
        id: `USR-${Date.now()}`,
        name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        email,
        role: role || 'Doctor',
        department: 'General Clinical Dept',
        avatar: 'https://images.unsplash.com/photo-1594824813576-9653063f640f?auto=format&fit=crop&q=80&w=400',
      };
    }

    const generatedToken = `jwt_medpulse_${Date.now()}_${Math.random().toString(36).substring(2)}`;
    localStorage.setItem('medpulse_current_user', JSON.stringify(matched));
    localStorage.setItem('medpulse_auth_token', generatedToken);

    setUser(matched);
    setToken(generatedToken);
    setLoading(false);
    resetInactivityTimer();
    toast.success(`Welcome back, ${matched.name}! (${matched.role} Portal)`);
    return matched;
  };

  // Switch demo role instantly
  const switchRole = (newRole) => {
    const users = getCollection(STORAGE_KEYS.USERS);
    const targetUser = users.find((u) => u.role === newRole) || {
      id: `USR-${newRole.toUpperCase()}`,
      name: `Demo ${newRole}`,
      email: `${newRole.toLowerCase()}@medpulse.org`,
      role: newRole,
      department: `${newRole} Dept`,
      avatar: newRole === 'Admin'
        ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
        : newRole === 'Receptionist'
        ? 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400'
        : newRole === 'Patient'
        ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
        : 'https://images.unsplash.com/photo-1594824813576-9653063f640f?auto=format&fit=crop&q=80&w=400',
    };

    localStorage.setItem('medpulse_current_user', JSON.stringify(targetUser));
    setUser(targetUser);
    resetInactivityTimer();
    toast.info(`Switched role to: ${newRole}`);
  };

  // Register handler
  const register = async (userData) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const newUser = {
      id: `USR-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role || 'Doctor',
      department: userData.department || 'Clinical Medicine',
      avatar: userData.role === 'Admin'
        ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
        : 'https://images.unsplash.com/photo-1594824813576-9653063f640f?auto=format&fit=crop&q=80&w=400',
    };

    const generatedToken = `jwt_medpulse_${Date.now()}`;
    localStorage.setItem('medpulse_current_user', JSON.stringify(newUser));
    localStorage.setItem('medpulse_auth_token', generatedToken);

    setUser(newUser);
    setToken(generatedToken);
    setLoading(false);
    toast.success(`Account registered successfully as ${newUser.role}!`);
    return newUser;
  };

  // Forgot password
  const forgotPassword = async (email) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success(`Password reset verification link sent to ${email}`);
    return true;
  };

  // Reset password
  const resetPassword = async (token, newPassword) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast.success('Password has been securely reset. You can now log in.');
    return true;
  };

  // Role permissions checker
  const hasRole = (...roles) => {
    if (!user) return false;
    if (user.role === 'Admin') return true; // Admin has universal access
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        loading,
        login,
        register,
        logout,
        switchRole,
        forgotPassword,
        resetPassword,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

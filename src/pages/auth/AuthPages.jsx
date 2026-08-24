import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { HeartPulse, Mail, Lock, User, Building, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Select } from '../../components/common/UIComponents';
import { loginSchema, registerSchema, forgotPasswordSchema, resetPasswordSchema } from '../../utils/validators';

export const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: 'admin@medpulse.org',
      password: 'password123',
      role: 'Admin',
    },
  });

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password, data.role);
      navigate('/dashboard');
    } catch (err) {
      // Handled in context
    }
  };

  const quickFill = (email, role) => {
    setValue('email', email);
    setValue('password', 'password123');
    setValue('role', role);
  };

  return (
    <div className="min-h-screen bg-medical-cross-pattern relative flex items-center justify-center p-4 overflow-y-auto">
      {/* Decorative ambient glowing orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/60 space-y-6 relative z-10 my-8">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 items-center justify-center text-white shadow-glow-primary mb-1">
            <HeartPulse className="w-8 h-8 animate-pulse-subtle" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Welcome to BioCore
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Sign in to access your enterprise healthcare workstation
          </p>
        </div>

        {/* Demo Quick Logins */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider text-center">
            ⚡ 1-Click Demo Portals
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => quickFill('admin@medpulse.org', 'Admin')}
              className="p-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60 hover:border-emerald-400 transition-colors text-left"
            >
              <span className="font-bold text-emerald-300">👑 Admin Desk</span>
              <p className="text-[10px] text-slate-300 font-normal mt-0.5">Full System Access</p>
            </button>
            <button
              type="button"
              onClick={() => quickFill('doctor@medpulse.org', 'Doctor')}
              className="p-2.5 rounded-xl border border-blue-500/40 bg-blue-950/50 text-blue-300 hover:bg-blue-900/60 hover:border-blue-400 transition-colors text-left"
            >
              <span className="font-bold text-blue-300">🩺 Doctor Clinic</span>
              <p className="text-[10px] text-slate-300 font-normal mt-0.5">Rx & Diagnostics</p>
            </button>
            <button
              type="button"
              onClick={() => quickFill('reception@medpulse.org', 'Receptionist')}
              className="p-2.5 rounded-xl border border-amber-500/40 bg-amber-950/50 text-amber-300 hover:bg-amber-900/60 hover:border-amber-400 transition-colors text-left"
            >
              <span className="font-bold text-amber-300">📋 Reception</span>
              <p className="text-[10px] text-slate-300 font-normal mt-0.5">Intake & Billing</p>
            </button>
            <button
              type="button"
              onClick={() => quickFill('patient@medpulse.org', 'Patient')}
              className="p-2.5 rounded-xl border border-purple-500/40 bg-purple-950/50 text-purple-300 hover:bg-purple-900/60 hover:border-purple-400 transition-colors text-left"
            >
              <span className="font-bold text-purple-300">🏥 Patient Portal</span>
              <p className="text-[10px] text-slate-300 font-normal mt-0.5">Appointments & Lab</p>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={Mail}
            type="email"
            placeholder="name@medpulse.org"
            {...register('email')}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={Lock}
            type="password"
            placeholder="••••••••"
            {...register('password')}
            error={errors.password?.message}
          />

          <Select
            label="Access Role"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            {...register('role')}
            error={errors.role?.message}
          >
            <option value="Admin">Administrator (Chief of Medicine)</option>
            <option value="Doctor">Doctor (Attending Physician)</option>
            <option value="Receptionist">Receptionist / Front Desk</option>
            <option value="Nurse">Clinical Nurse</option>
            <option value="Patient">Patient / Guardian</option>
          </Select>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-slate-300 font-medium select-none">
              <input type="checkbox" defaultChecked className="rounded text-emerald-600 focus:ring-emerald-500" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Forgot Password?
            </Link>
          </div>

          <Button type="submit" variant="primary" className="w-full py-3 font-bold text-sm shadow-lg hover:shadow-cyan-500/25" loading={loading} icon={ArrowRight}>
            Sign In to Workstation
          </Button>
        </form>

        <div className="text-center text-xs text-slate-300 pt-1">
          Need a new medical account?{' '}
          <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage = () => {
  const { register: registerUser, loading } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      role: 'Doctor',
      department: 'Cardiovascular Sciences',
    },
  });

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      navigate('/dashboard');
    } catch (err) {}
  };

  return (
    <div className="min-h-screen bg-medical-cross-pattern relative flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg bg-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/60 space-y-6 relative z-10 my-8">
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 items-center justify-center text-white shadow-glow-primary mb-1">
            <HeartPulse className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <h2 className="text-2xl font-black text-white">Register Staff / Patient Account</h2>
          <p className="text-xs text-slate-300">Create your BioCore Enterprise medical identity</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={User}
            placeholder="Dr. Alexander Wright"
            {...register('name')}
            error={errors.name?.message}
          />

          <Input
            label="Email Address"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={Mail}
            type="email"
            placeholder="alexander@medpulse.org"
            {...register('email')}
            error={errors.email?.message}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Role"
              labelClassName="text-slate-200"
              className="bg-slate-800/90 text-white border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
              {...register('role')}
              error={errors.role?.message}
            >
              <option value="Doctor">Doctor</option>
              <option value="Nurse">Nurse</option>
              <option value="Receptionist">Receptionist</option>
              <option value="Patient">Patient</option>
              <option value="Admin">Administrator</option>
            </Select>

            <Input
              label="Department / Wing"
              labelClassName="text-slate-200"
              className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
              icon={Building}
              placeholder="e.g. Cardiology"
              {...register('department')}
              error={errors.department?.message}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Password"
              labelClassName="text-slate-200"
              className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
              icon={Lock}
              type="password"
              placeholder="••••••••"
              {...register('password')}
              error={errors.password?.message}
            />
            <Input
              label="Confirm Password"
              labelClassName="text-slate-200"
              className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
              icon={Lock}
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />
          </div>

          <Button type="submit" variant="primary" className="w-full py-3 font-bold text-sm shadow-lg hover:shadow-cyan-500/25" loading={loading}>
            Create Account
          </Button>
        </form>

        <div className="text-center text-xs text-slate-300">
          Already registered?{' '}
          <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    await forgotPassword(data.email);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-medical-cross-pattern relative flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="w-full max-w-md bg-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/60 space-y-6 relative z-10 my-8">
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 items-center justify-center text-white shadow-glow-primary mb-1">
            <HeartPulse className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <h2 className="text-2xl font-black text-white">Reset Password</h2>
          <p className="text-xs text-slate-300">
            Enter your medical email address to receive password reset instructions
          </p>
        </div>

        {sent ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-12 h-12 bg-emerald-950/80 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-glow-primary">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs text-slate-200">
              Reset instructions sent! Check your inbox or click below to simulate reset.
            </p>
            <Link to="/reset-password">
              <Button variant="primary" className="w-full mt-2 font-bold">
                Continue to Set New Password
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Registered Email Address"
              labelClassName="text-slate-200"
              className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
              icon={Mail}
              placeholder="doctor@medpulse.org"
              {...register('email')}
              error={errors.email?.message}
            />
            <Button type="submit" variant="primary" className="w-full py-3 font-bold text-sm shadow-lg hover:shadow-cyan-500/25" loading={isSubmitting}>
              Send Reset Link
            </Button>
          </form>
        )}

        <div className="text-center text-xs">
          <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ResetPasswordPage = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    await resetPassword('demo_token', data.password);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-medical-cross-pattern relative flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="w-full max-w-md bg-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/60 space-y-6 relative z-10 my-8">
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 items-center justify-center text-white shadow-glow-primary mb-1">
            <HeartPulse className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <h2 className="text-2xl font-black text-white">Create New Password</h2>
          <p className="text-xs text-slate-300">
            Set a strong security password for your BioCore account
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="New Password"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={Lock}
            type="password"
            placeholder="••••••••"
            {...register('password')}
            error={errors.password?.message}
          />
          <Input
            label="Confirm New Password"
            labelClassName="text-slate-200"
            className="bg-slate-800/90 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400 focus:ring-cyan-500/20"
            icon={Lock}
            type="password"
            placeholder="••••••••"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />
          <Button type="submit" variant="primary" className="w-full py-3 font-bold text-sm shadow-lg hover:shadow-cyan-500/25" loading={isSubmitting}>
            Update Password
          </Button>
        </form>

        <div className="text-center text-xs">
          <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
console.log('AuthPages.jsx loaded');
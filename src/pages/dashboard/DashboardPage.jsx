import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Calendar,
  Receipt,
  Pill,
  FlaskConical,
  DollarSign,
  Bed,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronRight,
  Stethoscope,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../../components/common/UIComponents';
import {
  RevenueTrendsChart,
  DepartmentWorkloadChart,
  AppointmentStatusChart,
  WeatherWidget,
} from '../../components/charts/DashboardCharts';
import { formatCurrency, fromNow } from '../../utils/formatters';

export const DashboardPage = () => {
  const {
    patients,
    doctors,
    appointments,
    invoices,
    pharmacy,
    labReports,
    activities,
    branches,
  } = useHospital();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Metrics Calculations
  const totalPatients = patients.length;
  const totalDoctors = doctors.length;
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter((a) => a.appointmentDate === todayStr || a.status === 'In-Progress');
  const pendingInvoices = invoices.filter((i) => i.status === 'Pending');
  const pendingBillsAmount = pendingInvoices.reduce((acc, curr) => acc + (curr.patientAmountDue || 0), 0);
  const lowStockMedicines = pharmacy.filter((p) => p.status === 'Low-Stock' || p.status === 'Critical');
  const pendingLabTests = labReports.filter((l) => l.status === 'Pending' || l.status === 'Processing');
  const totalRevenue = invoices.filter((i) => i.status === 'Paid').reduce((acc, curr) => acc + (curr.subtotal || 0), 0);

  const totalBeds = branches.reduce((acc, b) => acc + (b.totalBeds || 0), 0);
  const availableBeds = branches.reduce((acc, b) => acc + (b.availableBeds || 0), 0);
  const bedOccupancyRate = totalBeds ? Math.round(((totalBeds - availableBeds) / totalBeds) * 100) : 78;

  const statCards = [
    {
      title: 'Total Registered Patients',
      value: totalPatients.toString(),
      subtext: '+12% from last month',
      icon: Users,
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      link: '/patients',
    },
    {
      title: 'Active Physicians',
      value: totalDoctors.toString(),
      subtext: '5 departments on duty',
      icon: UserCheck,
      color: 'blue',
      gradient: 'from-cyan-500 to-blue-600',
      bgGlow: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
      link: '/doctors',
    },
    {
      title: "Today's Appointments",
      value: todayAppointments.length.toString(),
      subtext: `${appointments.filter((a) => a.status === 'Completed').length} completed today`,
      icon: Calendar,
      color: 'purple',
      gradient: 'from-purple-500 to-indigo-600',
      bgGlow: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
      link: '/appointments',
    },
    {
      title: 'Pending Invoices Due',
      value: formatCurrency(pendingBillsAmount),
      subtext: `${pendingInvoices.length} invoices awaiting payment`,
      icon: Receipt,
      color: 'amber',
      gradient: 'from-amber-500 to-orange-600',
      bgGlow: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      link: '/billing',
    },
    {
      title: 'Pharmacy Alerts',
      value: lowStockMedicines.length.toString(),
      subtext: 'Critical inventory items',
      icon: Pill,
      color: 'rose',
      gradient: 'from-rose-500 to-red-600',
      bgGlow: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      link: '/pharmacy',
    },
    {
      title: 'Pending Lab Tests',
      value: pendingLabTests.length.toString(),
      subtext: 'Samples in processing queue',
      icon: FlaskConical,
      color: 'teal',
      gradient: 'from-teal-500 to-emerald-600',
      bgGlow: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      link: '/laboratory',
    },
    {
      title: 'Hospital Revenue (YTD)',
      value: formatCurrency(totalRevenue || 79400),
      subtext: '+18.4% annual growth',
      icon: DollarSign,
      color: 'emerald',
      gradient: 'from-emerald-600 to-green-600',
      bgGlow: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      link: '/billing',
    },
    {
      title: 'Bed Occupancy Rate',
      value: `${bedOccupancyRate}%`,
      subtext: `${availableBeds} beds available in network`,
      icon: Bed,
      color: 'blue',
      gradient: 'from-blue-600 to-indigo-600',
      bgGlow: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      link: '/locations',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-850 to-emerald-950 text-white shadow-xl border border-emerald-500/20">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Activity className="w-3.5 h-3.5" /> Enterprise Hospital Operational Center
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Good Day, {user?.name || 'Administrator'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Hospital systems are running optimally across all 3 regional medical campuses. You have{' '}
              <strong className="text-emerald-400">{todayAppointments.length} appointments</strong> scheduled today.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={() => navigate('/appointments')}
            >
              Book Appointment
            </Button>
            <Button
              variant="cyan"
              size="sm"
              icon={Users}
              onClick={() => navigate('/patients')}
            >
              Admit Patient
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              icon={Pill}
              onClick={() => navigate('/prescriptions')}
            >
              New Rx
            </Button>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(card.link)}
              className="glass-card glass-card-hover rounded-2xl p-5 cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {card.title}
                  </p>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
                    {card.value}
                  </h3>
                </div>
                <div className={`p-3 rounded-2xl ${card.bgGlow} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400 text-[11px]">{card.subtext}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center group-hover:translate-x-1 transition-transform">
                  View <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Admissions Trend */}
        <div className="lg:col-span-2">
          <Card
            title="Hospital Revenue & Clinical Admissions"
            subtitle="Monthly financial overview vs projected targets ($USD)"
            headerAction={
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                <TrendingUp className="w-3.5 h-3.5" /> +14.2% Growth
              </span>
            }
          >
            <RevenueTrendsChart />
          </Card>
        </div>

        {/* Weather & Environmental Widget */}
        <div className="space-y-6">
          <WeatherWidget />

          <Card
            title="Appointment Status Distribution"
            subtitle="Clinical consultation workflow"
          >
            <AppointmentStatusChart />
          </Card>
        </div>
      </div>

      {/* Department Workload & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Workload Bar Chart */}
        <div className="lg:col-span-2">
          <Card
            title="Department Workload & Active Consultations"
            subtitle="Real-time patient distribution across specialist wings"
          >
            <DepartmentWorkloadChart />
          </Card>
        </div>

        {/* Live System Activity Feed */}
        <div>
          <Card
            title="Recent Clinical Activity"
            subtitle="Real-time hospital audit feed"
            headerAction={
              <button
                onClick={() => navigate('/appointments')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                View All
              </button>
            }
          >
            <div className="space-y-3.5">
              {activities.slice(0, 5).map((act) => (
                <div key={act.id} className="flex items-start gap-3 text-xs">
                  <div className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{act.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{act.description}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">{fromNow(act.timestamp)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { CloudSun, Wind, Droplets, Thermometer, TrendingUp, Users, Activity, Sparkles } from 'lucide-react';
import { Card } from '../common/UIComponents';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 42000, target: 38000, admissions: 120 },
  { month: 'Feb', revenue: 48500, target: 40000, admissions: 135 },
  { month: 'Mar', revenue: 56000, target: 45000, admissions: 160 },
  { month: 'Apr', revenue: 51200, target: 46000, admissions: 148 },
  { month: 'May', revenue: 64000, target: 50000, admissions: 190 },
  { month: 'Jun', revenue: 72500, target: 55000, admissions: 215 },
  { month: 'Jul', revenue: 68900, target: 58000, admissions: 200 },
  { month: 'Aug', revenue: 79400, target: 62000, admissions: 230 },
];

const DEPARTMENT_WORKLOAD = [
  { name: 'Cardiology', patients: 142, fill: '#10b981' },
  { name: 'Neurology', patients: 98, fill: '#06b6d4' },
  { name: 'Pediatrics', patients: 115, fill: '#8b5cf6' },
  { name: 'Orthopedics', patients: 84, fill: '#f59e0b' },
  { name: 'Dermatology', patients: 76, fill: '#f43f5e' },
];

const STATUS_DISTRIBUTION = [
  { name: 'Completed', value: 45, color: '#10b981' },
  { name: 'Scheduled', value: 30, color: '#06b6d4' },
  { name: 'In-Progress', value: 15, color: '#f59e0b' },
  { name: 'Cancelled', value: 10, color: '#f43f5e' },
];

export const RevenueTrendsChart = () => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415520" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `$${v / 1000}k`} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '12px',
              border: '1px solid #1e293b',
              color: '#f8fafc',
              fontSize: '12px',
            }}
            formatter={(val) => [`$${val.toLocaleString()}`, '']}
          />
          <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Hospital Revenue" />
          <Area type="monotone" dataKey="target" stroke="#06b6d4" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorTarget)" name="Target Revenue" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DepartmentWorkloadChart = () => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={DEPARTMENT_WORKLOAD} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415520" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '12px',
              border: '1px solid #1e293b',
              color: '#f8fafc',
              fontSize: '12px',
            }}
            formatter={(val) => [`${val} active consultations`, 'Workload']}
          />
          <Bar dataKey="patients" radius={[8, 8, 0, 0]} barSize={36}>
            {DEPARTMENT_WORKLOAD.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const AppointmentStatusChart = () => {
  return (
    <div className="h-56 w-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={STATUS_DISTRIBUTION}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
          >
            {STATUS_DISTRIBUTION.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderRadius: '12px',
              border: '1px solid #1e293b',
              color: '#f8fafc',
              fontSize: '12px',
            }}
            formatter={(val) => [`${val}% of appointments`, '']}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => <span className="text-xs text-slate-600 dark:text-slate-300 ml-1">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const WeatherWidget = () => {
  const [weather] = useState({
    temp: 72,
    condition: 'Partly Sunny · Moderate UV',
    humidity: 48,
    airQuality: 'Good (AQI 24)',
    hospitalComfortIndex: 'Optimal (Clean Air Filtration: 99.8%)',
  });

  return (
    <div className="p-4 rounded-2xl bg-gradient-to-br from-teal-500/10 via-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 dark:border-emerald-500/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-emerald-500 text-white flex items-center justify-center shadow-md">
            <CloudSun className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">{weather.temp}°F</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Chicago Hub</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{weather.condition}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          <Sparkles className="w-3 h-3" /> Clean Air Zone
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 text-[11px]">
        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <Droplets className="w-3.5 h-3.5 text-cyan-500" />
          <span>Humidity: <strong>{weather.humidity}%</strong></span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <Wind className="w-3.5 h-3.5 text-emerald-500" />
          <span>Air Quality: <strong>{weather.airQuality}</strong></span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { MapPin, Building2, Bed, Phone, ShieldAlert, Navigation, Hospital } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Badge } from '../../components/common/UIComponents';
import { HospitalBranchesMap } from '../../components/maps/MapComponents';

export const HospitalLocationsPage = () => {
  const { branches } = useHospital();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Building2 className="w-7 h-7 text-emerald-500" /> Hospital Locations & Campus Map
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Explore BioCore regional tertiary hospitals, trauma units, intensive care capacity, and branch coordinates on OpenStreetMap
          </p>
        </div>
      </div>

      {/* Interactive Map Component */}
      <Card title="Regional Medical Campus Network (OpenStreetMap)" subtitle="Click branch markers for live emergency capacity">
        <HospitalBranchesMap branches={branches} />
      </Card>

      {/* Facilities Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 space-y-2">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <ShieldAlert className="w-5 h-5" /> 24/7 Level 1 Trauma Hub
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Central Michigan Avenue campus equipped with helipad, rapid-response catheterization lab, and dedicated pediatric trauma triage.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 space-y-2">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm">
            <Bed className="w-5 h-5" /> Smart Bed Telemetry
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Centralized ICU telemetry feeds with automated vital threshold alerts across all 3 tertiary locations.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-800/40 space-y-2">
          <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-sm">
            <Navigation className="w-5 h-5" /> Emergency Ambulance Fleet
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            GPS-tracked ICU ambulances with real-time patient transit telemetry to receiving emergency physicians.
          </p>
        </div>
      </div>
    </div>
  );
};

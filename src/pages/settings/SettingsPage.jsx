import React, { useState } from 'react';
import {
  Settings,
  Mail,
  Cloud,
  MapPin,
  Moon,
  Sun,
  Database,
  RefreshCw,
  Download,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import { Card, Button, Input, Select } from '../../components/common/UIComponents';

export const SettingsPage = () => {
  const { handleResetData } = useHospital();
  const { isDark, toggleTheme } = useTheme();
  const { triggerEmailNotification, setIsEmailModalOpen } = useNotifications();

  const [testEmail, setTestEmail] = useState('doctor@medpulse.org');
  const [testingEmail, setTestingEmail] = useState(false);

  const handleSendTestNotification = async () => {
    setTestingEmail(true);
    try {
      await triggerEmailNotification('appointmentConfirmed', {
        appointment: {
          id: 'TEST-999',
          appointmentDate: new Date().toISOString().split('T')[0],
          appointmentTime: '11:00 AM',
          doctorName: 'Dr. Evelyn Reed',
          department: 'Cardiovascular Sciences',
          patientName: 'Clinical Test Recipient',
          patientEmail: testEmail,
        },
        patient: { name: 'Clinical Test Recipient', email: testEmail },
        doctor: { name: 'Dr. Evelyn Reed' },
      });
    } finally {
      setTestingEmail(false);
    }
  };

  const handleExportFullDatabaseJSON = () => {
    const data = {
      patients: localStorage.getItem('medpulse_patients'),
      doctors: localStorage.getItem('medpulse_doctors'),
      appointments: localStorage.getItem('medpulse_appointments'),
      prescriptions: localStorage.getItem('medpulse_prescriptions'),
      labReports: localStorage.getItem('medpulse_lab_reports'),
      billing: localStorage.getItem('medpulse_billing'),
      pharmacy: localStorage.getItem('medpulse_pharmacy'),
      timestamp: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medpulse_full_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <Settings className="w-7 h-7 text-emerald-500" /> System Settings & Integrations
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Configure third-party APIs (EmailJS, Cloudinary, OpenStreetMap), visual preferences, and database backups
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* EmailJS Configuration & Live Test */}
        <Card
          title="EmailJS Automated Notification Engine"
          subtitle="Clinical email notifications (Confirmations, Cancellations, Lab Results, Invoices, Rx)"
          headerAction={
            <Button variant="outline" size="xs" onClick={() => setIsEmailModalOpen(true)}>
              View Audit Logs
            </Button>
          }
        >
          <div className="space-y-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>
                EmailJS integration is active with automated dispatch logs recorded locally.
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Test Email Trigger</label>
              <div className="flex gap-2">
                <Input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="recipient@example.com"
                />
                <Button
                  variant="primary"
                  size="sm"
                  loading={testingEmail}
                  onClick={handleSendTestNotification}
                >
                  Send Test
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Cloudinary Integration */}
        <Card
          title="Cloudinary Media & Document Storage"
          subtitle="Image and PDF file management with upload progress tracking"
        >
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl flex items-center gap-2 text-xs text-blue-700 dark:text-blue-300">
              <Cloud className="w-5 h-5 shrink-0" />
              <span>
                File Type Validation: JPG, PNG, WEBP, PDF (Max 5MB per upload). Client FileReader fallback active.
              </span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <p>• Patient Profile Photos</p>
              <p>• Laboratory Scans & Imaging</p>
              <p>• Electronic Medical Records (EMR)</p>
            </div>
          </div>
        </Card>

        {/* OpenStreetMap Service Status */}
        <Card
          title="OpenStreetMap & Nominatim Geocoding"
          subtitle="Address autocomplete, patient coordinate mapping, and branch navigation"
        >
          <div className="space-y-4">
            <div className="p-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-xl flex items-center gap-2 text-xs text-teal-700 dark:text-teal-300">
              <MapPin className="w-5 h-5 shrink-0" />
              <span>OpenStreetMap Leaflet Engine active with Nominatim forward/reverse geocoding.</span>
            </div>
          </div>
        </Card>

        {/* Database Management & Backups */}
        <Card
          title="Database Maintenance & Factory Reset"
          subtitle="Manage local browser state and seed records"
        >
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                size="sm"
                icon={Download}
                onClick={handleExportFullDatabaseJSON}
                className="w-full"
              >
                Export JSON Backup
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={RefreshCw}
                onClick={handleResetData}
                className="w-full"
              >
                Reset to Demo Data
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

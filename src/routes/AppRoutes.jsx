import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/LayoutComponents';
import { ProtectedRoute } from './ProtectedRoute';

// Auth Pages
import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetPasswordPage,
} from '../pages/auth/AuthPages';

// Clinical & System Pages
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { PatientListPage } from '../pages/patients/PatientListPage';
import { PatientDetailPage } from '../pages/patients/PatientDetailPage';
import { DoctorListPage } from '../pages/doctors/DoctorPages';
import { AppointmentListPage } from '../pages/appointments/AppointmentPages';
import { PrescriptionListPage } from '../pages/prescriptions/PrescriptionPages';
import { LabReportListPage } from '../pages/laboratory/LaboratoryPages';
import { BillingListPage } from '../pages/billing/BillingPages';
import { PharmacyInventoryPage } from '../pages/pharmacy/PharmacyPages';
import { HospitalLocationsPage } from '../pages/locations/HospitalLocationsPage';
import { SettingsPage } from '../pages/settings/SettingsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Enterprise Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Module 3: Patient Management */}
          <Route path="/patients" element={<PatientListPage />} />
          <Route path="/patients/:id" element={<PatientDetailPage />} />

          {/* Doctors */}
          <Route path="/doctors" element={<DoctorListPage />} />

          {/* Appointments */}
          <Route path="/appointments" element={<AppointmentListPage />} />

          {/* Prescriptions */}
          <Route path="/prescriptions" element={<PrescriptionListPage />} />

          {/* Laboratory */}
          <Route path="/laboratory" element={<LabReportListPage />} />

          {/* Billing & Invoices */}
          <Route path="/billing" element={<BillingListPage />} />

          {/* Pharmacy */}
          <Route path="/pharmacy" element={<PharmacyInventoryPage />} />

          {/* OpenStreetMap Locations */}
          <Route path="/locations" element={<HospitalLocationsPage />} />

          {/* Settings */}
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { patientService } from '../services/patientService';
import { 
  doctorService, 
  appointmentService, 
  prescriptionService, 
  labService, 
  billingService, 
  pharmacyService 
} from '../services/clinicalServices';
import { getCollection, resetDatabaseToDefaults, STORAGE_KEYS } from '../services/api/mockDatabase';
import { useNotifications } from './NotificationContext';

const HospitalContext = createContext();

export const HospitalProvider = ({ children }) => {
  const { triggerEmailNotification, addNotification } = useNotifications();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [labReports, setLabReports] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [pharmacy, setPharmacy] = useState([]);
  const [branches, setBranches] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load all initial data from local storage/mock API
  const refreshAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [
        patRes,
        docRes,
        aptRes,
        rxRes,
        labRes,
        billRes,
        pharmRes,
      ] = await Promise.all([
        patientService.getPatients({ limit: 100 }),
        doctorService.getDoctors({ limit: 100 }),
        appointmentService.getAppointments({ limit: 100 }),
        prescriptionService.getPrescriptions({ limit: 100 }),
        labService.getLabReports({ limit: 100 }),
        billingService.getInvoices({ limit: 100 }),
        pharmacyService.getMedicines({ limit: 100 }),
      ]);

      setPatients(patRes.data.items || []);
      setDoctors(docRes.data.items || []);
      setAppointments(aptRes.data.items || []);
      setPrescriptions(rxRes.data.items || []);
      setLabReports(labRes.data.items || []);
      setInvoices(billRes.data.items || []);
      setPharmacy(pharmRes.data.items || []);
      setBranches(getCollection(STORAGE_KEYS.BRANCHES));
      setActivities(getCollection(STORAGE_KEYS.ACTIVITIES));
    } catch (err) {
      console.error('Failed to load hospital data:', err);
      toast.error('Error synchronizing hospital data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  // Log activity helper
  const logActivity = (type, title, description, icon = 'activity') => {
    const newAct = {
      id: `ACT-${Date.now()}`,
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
      icon,
    };
    const current = getCollection(STORAGE_KEYS.ACTIVITIES);
    const updated = [newAct, ...current].slice(0, 30);
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(updated));
    setActivities(updated);
  };

  // ==================== PATIENTS CRUD ====================
  const addPatient = async (patientData) => {
    try {
      const res = await patientService.createPatient(patientData);
      setPatients((prev) => [res.data, ...prev]);
      logActivity('patient_registered', 'Patient Registered', `${res.data.name} admitted to system`, 'user-plus');
      toast.success(`Patient ${res.data.name} registered successfully!`);
      return res.data;
    } catch (err) {
      toast.error(err.message || 'Failed to create patient');
      throw err;
    }
  };

  const updatePatient = async (id, patientData) => {
    try {
      const res = await patientService.updatePatient(id, patientData);
      setPatients((prev) => prev.map((p) => (p.id === id ? res.data : p)));
      toast.success(`Patient ${res.data.name} details updated!`);
      return res.data;
    } catch (err) {
      toast.error(err.message || 'Failed to update patient');
      throw err;
    }
  };

  const deletePatient = async (id) => {
    try {
      const patient = patients.find((p) => p.id === id);
      await patientService.deletePatient(id);
      setPatients((prev) => prev.filter((p) => p.id !== id));
      toast.info(`Patient ${patient?.name || id} deleted`);
    } catch (err) {
      toast.error('Failed to delete patient');
      throw err;
    }
  };

  // ==================== APPOINTMENTS CRUD & EMAILJS ====================
  const bookAppointment = async (appointmentData) => {
    try {
      const res = await appointmentService.createAppointment(appointmentData);
      setAppointments((prev) => [res.data, ...prev]);
      logActivity('appointment_created', 'Appointment Booked', `${res.data.patientName} with ${res.data.doctorName}`, 'calendar');
      toast.success(`Appointment #${res.data.id} booked successfully!`);

      // Trigger EmailJS automated confirmation
      const patient = patients.find((p) => p.id === res.data.patientId) || {
        name: res.data.patientName,
        email: res.data.patientEmail,
      };
      const doctor = doctors.find((d) => d.id === res.data.doctorId) || {
        name: res.data.doctorName,
      };

      triggerEmailNotification('appointmentConfirmed', {
        appointment: res.data,
        patient,
        doctor,
      });

      return res.data;
    } catch (err) {
      toast.error(err.message || 'Failed to book appointment');
      throw err;
    }
  };

  const updateAppointmentStatus = async (id, status, notes = '') => {
    try {
      const existing = appointments.find((a) => a.id === id);
      const res = await appointmentService.updateAppointment(id, { status, ...(notes ? { notes } : {}) });
      setAppointments((prev) => prev.map((a) => (a.id === id ? res.data : a)));
      toast.success(`Appointment marked as ${status}`);

      if (status === 'Cancelled') {
        const patient = patients.find((p) => p.id === existing?.patientId) || {
          name: existing?.patientName,
          email: existing?.patientEmail,
        };
        triggerEmailNotification('appointmentCancelled', {
          appointment: res.data,
          patient,
          reason: notes || 'Status updated to Cancelled',
        });
      }

      return res.data;
    } catch (err) {
      toast.error('Failed to update appointment status');
      throw err;
    }
  };

  // ==================== PRESCRIPTIONS & EMAILJS ====================
  const createPrescription = async (prescriptionData) => {
    try {
      const res = await prescriptionService.createPrescription(prescriptionData);
      setPrescriptions((prev) => [res.data, ...prev]);
      logActivity('prescription_issued', 'Prescription Issued', `Rx #${res.data.id} for ${res.data.patientName}`, 'file-text');
      toast.success(`Prescription #${res.data.id} generated!`);

      // Trigger EmailJS prescription notification
      const patient = patients.find((p) => p.id === res.data.patientId) || {
        name: res.data.patientName,
        email: 'patient@example.com',
      };
      triggerEmailNotification('prescriptionReady', {
        prescription: res.data,
        patient,
        doctor: { name: res.data.doctorName },
      });

      return res.data;
    } catch (err) {
      toast.error('Failed to create prescription');
      throw err;
    }
  };

  // ==================== LAB REPORTS & EMAILJS ====================
  const createLabReport = async (reportData) => {
    try {
      const res = await labService.createLabReport(reportData);
      setLabReports((prev) => [res.data, ...prev]);
      logActivity('lab_created', 'Lab Report Created', `${res.data.testName} for ${res.data.patientName}`, 'flask');
      toast.success(`Lab Report #${res.data.id} created!`);

      if (res.data.status === 'Completed') {
        const patient = patients.find((p) => p.id === res.data.patientId) || {
          name: res.data.patientName,
          email: 'patient@example.com',
        };
        triggerEmailNotification('labReportReady', {
          labReport: res.data,
          patient,
        });
      }

      return res.data;
    } catch (err) {
      toast.error('Failed to create lab report');
      throw err;
    }
  };

  const updateLabReport = async (id, updates) => {
    try {
      const res = await labService.updateLabReport(id, updates);
      setLabReports((prev) => prev.map((l) => (l.id === id ? res.data : l)));
      toast.success(`Lab Report #${id} updated!`);

      if (updates.status === 'Completed') {
        const patient = patients.find((p) => p.id === res.data.patientId) || {
          name: res.data.patientName,
          email: 'patient@example.com',
        };
        triggerEmailNotification('labReportReady', {
          labReport: res.data,
          patient,
        });
      }

      return res.data;
    } catch (err) {
      toast.error('Failed to update lab report');
      throw err;
    }
  };

  // ==================== BILLING & EMAILJS ====================
  const createInvoice = async (invoiceData) => {
    try {
      const res = await billingService.createInvoice(invoiceData);
      setInvoices((prev) => [res.data, ...prev]);
      logActivity('invoice_generated', 'Invoice Generated', `Invoice #${res.data.id} ($${res.data.subtotal}) for ${res.data.patientName}`, 'receipt');
      toast.success(`Invoice #${res.data.id} created!`);

      const patient = patients.find((p) => p.id === res.data.patientId) || {
        name: res.data.patientName,
        email: res.data.patientEmail || 'patient@example.com',
      };

      triggerEmailNotification('billingInvoiceGenerated', {
        invoice: res.data,
        patient,
      });

      return res.data;
    } catch (err) {
      toast.error('Failed to generate invoice');
      throw err;
    }
  };

  const payInvoice = async (id, paymentMethod = 'Credit Card') => {
    try {
      const res = await billingService.updateInvoice(id, {
        status: 'Paid',
        paymentMethod,
        paymentDate: new Date().toISOString().split('T')[0],
      });
      setInvoices((prev) => prev.map((inv) => (inv.id === id ? res.data : inv)));
      logActivity('invoice_paid', 'Payment Received', `Invoice #${id} settled ($${res.data.patientAmountDue})`, 'dollar-sign');
      toast.success(`Payment of $${res.data.patientAmountDue} recorded successfully!`);
      return res.data;
    } catch (err) {
      toast.error('Failed to process payment');
      throw err;
    }
  };

  // ==================== PHARMACY ====================
  const addMedicine = async (medData) => {
    try {
      const res = await pharmacyService.createMedicine(medData);
      setPharmacy((prev) => [res.data, ...prev]);
      toast.success(`Medicine ${res.data.name} added to inventory!`);
      return res.data;
    } catch (err) {
      toast.error('Failed to add medicine');
      throw err;
    }
  };

  const dispenseMedicine = async (id, quantity) => {
    try {
      const res = await pharmacyService.dispenseMedicine(id, quantity);
      setPharmacy((prev) => prev.map((m) => (m.id === id ? res.data : m)));
      toast.success(`Dispensed ${quantity} units of ${res.data.name}`);
      return res.data;
    } catch (err) {
      toast.error('Failed to dispense medicine');
      throw err;
    }
  };

  // Reset to demo data
  const handleResetData = () => {
    resetDatabaseToDefaults();
    refreshAllData();
    toast.success('Hospital database reset to factory demo records!');
  };

  return (
    <HospitalContext.Provider
      value={{
        patients,
        doctors,
        appointments,
        prescriptions,
        labReports,
        invoices,
        pharmacy,
        branches,
        activities,
        loading,
        refreshAllData,
        handleResetData,
        // CRUD handlers
        addPatient,
        updatePatient,
        deletePatient,
        bookAppointment,
        updateAppointmentStatus,
        createPrescription,
        createLabReport,
        updateLabReport,
        createInvoice,
        payInvoice,
        addMedicine,
        dispenseMedicine,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospital must be used within a HospitalProvider');
  }
  return context;
};

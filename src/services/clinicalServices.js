import { mockRestRequest } from './api/axiosInstance';
import { STORAGE_KEYS } from './api/mockDatabase';

export const doctorService = {
  getDoctors: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.DOCTORS, { params });
  },
  getDoctorById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.DOCTORS, { id });
  },
  createDoctor: async (doctorData) => {
    const newDoc = {
      ...doctorData,
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      rating: 5.0,
      reviewsCount: 1,
      status: 'Active',
    };
    return mockRestRequest('POST', STORAGE_KEYS.DOCTORS, { data: newDoc });
  },
  updateDoctor: async (id, doctorData) => {
    return mockRestRequest('PUT', STORAGE_KEYS.DOCTORS, { id, data: doctorData });
  },
  deleteDoctor: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.DOCTORS, { id });
  },
};

export const appointmentService = {
  getAppointments: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.APPOINTMENTS, { params });
  },
  getAppointmentById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.APPOINTMENTS, { id });
  },
  createAppointment: async (appointmentData) => {
    const newApt = {
      ...appointmentData,
      id: `APT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      status: appointmentData.status || 'Scheduled',
      createdAt: new Date().toISOString(),
    };
    return mockRestRequest('POST', STORAGE_KEYS.APPOINTMENTS, { data: newApt });
  },
  updateAppointment: async (id, appointmentData) => {
    return mockRestRequest('PATCH', STORAGE_KEYS.APPOINTMENTS, { id, data: appointmentData });
  },
  deleteAppointment: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.APPOINTMENTS, { id });
  },
};

export const prescriptionService = {
  getPrescriptions: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.PRESCRIPTIONS, { params });
  },
  getPrescriptionById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.PRESCRIPTIONS, { id });
  },
  createPrescription: async (prescriptionData) => {
    const newRx = {
      ...prescriptionData,
      id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      digitalSignature: prescriptionData.digitalSignature || `Signed electronically by ${prescriptionData.doctorName || 'Authorized Physician'}, MD`,
    };
    return mockRestRequest('POST', STORAGE_KEYS.PRESCRIPTIONS, { data: newRx });
  },
  updatePrescription: async (id, data) => {
    return mockRestRequest('PUT', STORAGE_KEYS.PRESCRIPTIONS, { id, data });
  },
  deletePrescription: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.PRESCRIPTIONS, { id });
  },
};

export const labService = {
  getLabReports: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.LAB_REPORTS, { params });
  },
  getLabReportById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.LAB_REPORTS, { id });
  },
  createLabReport: async (reportData) => {
    const newReport = {
      ...reportData,
      id: `LAB-${Math.floor(1000 + Math.random() * 9000)}`,
      sampleDate: reportData.sampleDate || new Date().toISOString().split('T')[0],
      status: reportData.status || 'Pending',
    };
    return mockRestRequest('POST', STORAGE_KEYS.LAB_REPORTS, { data: newReport });
  },
  updateLabReport: async (id, data) => {
    return mockRestRequest('PUT', STORAGE_KEYS.LAB_REPORTS, { id, data });
  },
  deleteLabReport: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.LAB_REPORTS, { id });
  },
};

export const billingService = {
  getInvoices: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.BILLING, { params });
  },
  getInvoiceById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.BILLING, { id });
  },
  createInvoice: async (invoiceData) => {
    const newInvoice = {
      ...invoiceData,
      id: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      invoiceDate: invoiceData.invoiceDate || new Date().toISOString().split('T')[0],
      status: invoiceData.status || 'Pending',
    };
    return mockRestRequest('POST', STORAGE_KEYS.BILLING, { data: newInvoice });
  },
  updateInvoice: async (id, data) => {
    return mockRestRequest('PATCH', STORAGE_KEYS.BILLING, { id, data });
  },
  deleteInvoice: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.BILLING, { id });
  },
};

export const pharmacyService = {
  getMedicines: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.PHARMACY, { params });
  },
  getMedicineById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.PHARMACY, { id });
  },
  createMedicine: async (medData) => {
    const newMed = {
      ...medData,
      id: `MED-${Math.floor(1000 + Math.random() * 9000)}`,
      status: medData.stockQuantity > (medData.minThreshold || 50) ? 'In-Stock' : (medData.stockQuantity > 0 ? 'Low-Stock' : 'Out-of-Stock'),
    };
    return mockRestRequest('POST', STORAGE_KEYS.PHARMACY, { data: newMed });
  },
  updateMedicine: async (id, data) => {
    return mockRestRequest('PUT', STORAGE_KEYS.PHARMACY, { id, data });
  },
  deleteMedicine: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.PHARMACY, { id });
  },
  dispenseMedicine: async (id, quantity) => {
    const med = (await mockRestRequest('GET', STORAGE_KEYS.PHARMACY, { id })).data;
    const newQty = Math.max(0, med.stockQuantity - quantity);
    const newStatus = newQty === 0 ? 'Out-of-Stock' : (newQty < med.minThreshold ? 'Low-Stock' : 'In-Stock');
    return mockRestRequest('PATCH', STORAGE_KEYS.PHARMACY, { 
      id, 
      data: { stockQuantity: newQty, status: newStatus } 
    });
  }
};

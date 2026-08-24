import { mockRestRequest } from './api/axiosInstance';
import { STORAGE_KEYS } from './api/mockDatabase';

export const patientService = {
  // GET /patients?page=1&limit=10&q=query&bloodGroup=A+
  getPatients: async (params) => {
    return mockRestRequest('GET', STORAGE_KEYS.PATIENTS, { params });
  },

  // GET /patients/:id
  getPatientById: async (id) => {
    return mockRestRequest('GET', STORAGE_KEYS.PATIENTS, { id });
  },

  // POST /patients
  createPatient: async (patientData) => {
    const newPatient = {
      ...patientData,
      id: `PAT-${Math.floor(1000 + Math.random() * 9000)}`,
      registeredDate: new Date().toISOString().split('T')[0],
      status: patientData.status || 'Active',
      documents: patientData.documents || [],
      vitals: patientData.vitals || {
        bloodPressure: '120/80',
        heartRate: 72,
        temperature: 98.6,
        spO2: 99,
        weight: '70 kg',
        height: '170 cm',
        bmi: '24.2',
      },
    };
    return mockRestRequest('POST', STORAGE_KEYS.PATIENTS, { data: newPatient });
  },

  // PUT /patients/:id
  updatePatient: async (id, patientData) => {
    return mockRestRequest('PUT', STORAGE_KEYS.PATIENTS, { id, data: patientData });
  },

  // DELETE /patients/:id
  deletePatient: async (id) => {
    return mockRestRequest('DELETE', STORAGE_KEYS.PATIENTS, { id });
  },
};

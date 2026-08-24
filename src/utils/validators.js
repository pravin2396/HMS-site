import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  role: yup.string().required('Role is required'),
});

export const registerSchema = yup.object().shape({
  name: yup.string().min(3, 'Name must be at least 3 characters').required('Full name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  role: yup.string().required('Role is required'),
  department: yup.string().required('Department is required'),
});

export const forgotPasswordSchema = yup.object().shape({
  email: yup.string().email('Invalid email address').required('Email is required'),
});

export const resetPasswordSchema = yup.object().shape({
  password: yup.string().min(6, 'Password must be at least 6 characters').required('New password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
});

export const patientSchema = yup.object().shape({
  name: yup.string().min(2, 'Name is too short').required('Patient full name is required'),
  age: yup.number().typeError('Age must be a number').positive('Age must be positive').integer().required('Age is required'),
  gender: yup.string().oneOf(['Male', 'Female', 'Other']).required('Gender is required'),
  bloodGroup: yup.string().required('Blood Group is required'),
  phone: yup.string().required('Mobile number is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  emergencyName: yup.string().required('Emergency contact name is required'),
  emergencyPhone: yup.string().required('Emergency contact phone is required'),
  emergencyRel: yup.string().required('Relationship is required'),
  insuranceProvider: yup.string().optional(),
  insurancePolicy: yup.string().optional(),
  medicalHistory: yup.string().optional(),
});

export const appointmentSchema = yup.object().shape({
  patientId: yup.string().required('Please select a patient'),
  doctorId: yup.string().required('Please select a doctor'),
  appointmentDate: yup.string().required('Date is required'),
  appointmentTime: yup.string().required('Time slot is required'),
  type: yup.string().required('Appointment type is required'),
  symptoms: yup.string().required('Please describe symptoms or reason for visit'),
  notes: yup.string().optional(),
});

export const prescriptionSchema = yup.object().shape({
  patientId: yup.string().required('Please select a patient'),
  doctorId: yup.string().required('Please select a doctor'),
  diagnosis: yup.string().required('Diagnosis is required'),
  medicines: yup.array().of(
    yup.object().shape({
      name: yup.string().required('Medicine name is required'),
      dosage: yup.string().required('Dosage is required (e.g. 500mg)'),
      frequency: yup.string().required('Frequency is required'),
      duration: yup.string().required('Duration is required'),
      instructions: yup.string().optional(),
    })
  ).min(1, 'At least one medicine must be prescribed'),
  generalAdvice: yup.string().optional(),
  followUpDate: yup.string().optional(),
});

export const labReportSchema = yup.object().shape({
  patientId: yup.string().required('Please select a patient'),
  doctorId: yup.string().required('Please select a doctor'),
  testName: yup.string().required('Test name is required'),
  category: yup.string().required('Category is required'),
  technician: yup.string().required('Technician name is required'),
  remarks: yup.string().optional(),
  status: yup.string().required('Status is required'),
});

export const invoiceSchema = yup.object().shape({
  patientId: yup.string().required('Please select a patient'),
  items: yup.array().of(
    yup.object().shape({
      description: yup.string().required('Service/Item description is required'),
      quantity: yup.number().typeError('Quantity must be a number').positive().required(),
      unitPrice: yup.number().typeError('Unit price must be a number').positive().required(),
    })
  ).min(1, 'At least one invoice line item is required'),
  insuranceCovered: yup.number().typeError('Insurance amount must be a number').min(0).optional(),
});

export const medicineSchema = yup.object().shape({
  name: yup.string().required('Brand name is required'),
  genericName: yup.string().required('Generic name is required'),
  category: yup.string().required('Category is required'),
  dosageForm: yup.string().required('Dosage form is required'),
  strength: yup.string().required('Strength is required'),
  manufacturer: yup.string().required('Manufacturer is required'),
  batchNumber: yup.string().required('Batch number is required'),
  stockQuantity: yup.number().typeError('Stock must be a number').min(0).required('Stock is required'),
  minThreshold: yup.number().typeError('Threshold must be a number').min(1).required('Threshold is required'),
  unitPrice: yup.number().typeError('Price must be a number').positive().required('Unit price is required'),
  expiryDate: yup.string().required('Expiry date is required'),
});

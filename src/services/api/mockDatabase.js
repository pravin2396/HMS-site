/**
 * MedPulse Pro - Comprehensive Mock Database
 * Backed by localStorage with automatic seed data generation and full REST CRUD simulation.
 */

const STORAGE_KEYS = {
  PATIENTS: 'medpulse_patients',
  DOCTORS: 'medpulse_doctors',
  APPOINTMENTS: 'medpulse_appointments',
  PRESCRIPTIONS: 'medpulse_prescriptions',
  LAB_REPORTS: 'medpulse_lab_reports',
  BILLING: 'medpulse_billing',
  PHARMACY: 'medpulse_pharmacy',
  ACTIVITIES: 'medpulse_activities',
  NOTIFICATIONS: 'medpulse_notifications',
  BRANCHES: 'medpulse_branches',
  USERS: 'medpulse_users',
};

// Initial Seed Data
const INITIAL_DOCTORS = [
  {
    id: 'DOC-101',
    name: 'Dr. Evelyn Reed',
    specialization: 'Cardiology',
    department: 'Cardiovascular Sciences',
    email: 'evelyn.reed@medpulse.org',
    phone: '+1 (555) 234-5678',
    gender: 'Female',
    experienceYears: 14,
    consultationFee: 150,
    roomNumber: 'Suite 402 - Cardiology Wing',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    workingHours: '09:00 AM - 04:00 PM',
    rating: 4.9,
    reviewsCount: 128,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Board-certified cardiologist specializing in interventional cardiology and preventative cardiovascular wellness.',
  },
  {
    id: 'DOC-102',
    name: 'Dr. Marcus Vance',
    specialization: 'Neurology',
    department: 'Neurological Institute',
    email: 'marcus.vance@medpulse.org',
    phone: '+1 (555) 345-6789',
    gender: 'Male',
    experienceYears: 18,
    consultationFee: 180,
    roomNumber: 'Suite 510 - Neuro Center',
    availability: ['Mon', 'Wed', 'Fri'],
    workingHours: '10:00 AM - 05:00 PM',
    rating: 4.8,
    reviewsCount: 94,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    bio: 'Lead neurologist specializing in neurodegenerative disorders, acute stroke intervention, and cognitive therapy.',
  },
  {
    id: 'DOC-103',
    name: 'Dr. Sarah Lin',
    specialization: 'Pediatrics',
    department: 'Children & Adolescent Health',
    email: 'sarah.lin@medpulse.org',
    phone: '+1 (555) 456-7890',
    gender: 'Female',
    experienceYears: 10,
    consultationFee: 120,
    roomNumber: 'Suite 201 - Pediatric Wing',
    availability: ['Tue', 'Wed', 'Thu', 'Sat'],
    workingHours: '08:30 AM - 03:30 PM',
    rating: 5.0,
    reviewsCount: 156,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Dedicated pediatrician with deep expertise in childhood immunology, developmental milestones, and neonatal care.',
  },
  {
    id: 'DOC-104',
    name: 'Dr. Julian Thorne',
    specialization: 'Orthopedics',
    department: 'Orthopedic & Joint Institute',
    email: 'julian.thorne@medpulse.org',
    phone: '+1 (555) 567-8901',
    gender: 'Male',
    experienceYears: 16,
    consultationFee: 160,
    roomNumber: 'Suite 305 - Bone & Joint',
    availability: ['Mon', 'Tue', 'Thu', 'Fri'],
    workingHours: '09:00 AM - 05:00 PM',
    rating: 4.7,
    reviewsCount: 82,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&q=80&w=400',
    bio: 'Orthopedic surgeon specializing in robotic joint replacement, sports injury reconstruction, and arthroscopy.',
  },
  {
    id: 'DOC-105',
    name: 'Dr. Amara Okafor',
    specialization: 'Dermatology',
    department: 'Dermatology & Skin Science',
    email: 'amara.okafor@medpulse.org',
    phone: '+1 (555) 678-9012',
    gender: 'Female',
    experienceYears: 9,
    consultationFee: 130,
    roomNumber: 'Suite 104 - Skin Clinic',
    availability: ['Mon', 'Wed', 'Thu', 'Sat'],
    workingHours: '10:00 AM - 06:00 PM',
    rating: 4.9,
    reviewsCount: 110,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=400',
    bio: 'Clinical and cosmetic dermatologist specializing in dermatosurgery, eczema protocols, and laser therapies.',
  },
];

const INITIAL_PATIENTS = [
  {
    id: 'PAT-1001',
    name: 'Eleanor Vance',
    age: 42,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '+1 (555) 890-1234',
    email: 'eleanor.vance@example.com',
    dob: '1984-03-15',
    address: '742 Evergreen Terrace, Springfield, IL',
    coordinates: { lat: 39.7817, lng: -89.6501 },
    emergencyContact: {
      name: 'Arthur Vance',
      relationship: 'Spouse',
      phone: '+1 (555) 890-1235',
    },
    insurance: {
      provider: 'Blue Cross Shield',
      policyNumber: 'BCS-994821',
      validTill: '2027-12-31',
      coveragePercentage: 80,
    },
    medicalHistory: ['Hypertension', 'Mild Asthma', 'Penicillin Allergy'],
    vitals: {
      bloodPressure: '124/82',
      heartRate: 74,
      temperature: 98.4,
      spO2: 99,
      weight: '68 kg',
      height: '168 cm',
      bmi: '24.1',
    },
    status: 'Active',
    registeredDate: '2025-01-12',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    documents: [
      { id: 'DOC-U1', name: 'Initial_Assessment_2025.pdf', type: 'application/pdf', size: '1.4 MB', uploadDate: '2025-01-12', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { id: 'DOC-U2', name: 'Chest_XRay_Digital.png', type: 'image/png', size: '2.1 MB', uploadDate: '2025-02-14', url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: 'PAT-1002',
    name: 'Robert Chen',
    age: 58,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '+1 (555) 912-3456',
    email: 'robert.chen@example.com',
    dob: '1968-07-22',
    address: '1204 Pinecrest Drive, Chicago, IL',
    coordinates: { lat: 41.8781, lng: -87.6298 },
    emergencyContact: {
      name: 'May Chen',
      relationship: 'Daughter',
      phone: '+1 (555) 912-3457',
    },
    insurance: {
      provider: 'Aetna Health Care',
      policyNumber: 'AET-883019',
      validTill: '2026-10-15',
      coveragePercentage: 90,
    },
    medicalHistory: ['Type 2 Diabetes', 'Coronary Stent (2021)'],
    vitals: {
      bloodPressure: '136/88',
      heartRate: 80,
      temperature: 98.6,
      spO2: 97,
      weight: '82 kg',
      height: '175 cm',
      bmi: '26.8',
    },
    status: 'In-Treatment',
    registeredDate: '2025-02-01',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    documents: []
  },
  {
    id: 'PAT-1003',
    name: 'Sophia Martinez',
    age: 29,
    gender: 'Female',
    bloodGroup: 'B+',
    phone: '+1 (555) 321-7654',
    email: 'sophia.martinez@example.com',
    dob: '1997-11-04',
    address: '450 Oak Avenue, Naperville, IL',
    coordinates: { lat: 41.7508, lng: -88.1535 },
    emergencyContact: {
      name: 'Carlos Martinez',
      relationship: 'Brother',
      phone: '+1 (555) 321-7655',
    },
    insurance: {
      provider: 'UnitedHealthcare',
      policyNumber: 'UHC-440219',
      validTill: '2028-04-30',
      coveragePercentage: 85,
    },
    medicalHistory: ['Migraine', 'No known drug allergies'],
    vitals: {
      bloodPressure: '118/76',
      heartRate: 68,
      temperature: 98.2,
      spO2: 100,
      weight: '59 kg',
      height: '165 cm',
      bmi: '21.7',
    },
    status: 'Active',
    registeredDate: '2025-03-10',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    documents: []
  },
  {
    id: 'PAT-1004',
    name: 'James Wilson',
    age: 65,
    gender: 'Male',
    bloodGroup: 'AB-',
    phone: '+1 (555) 654-9870',
    email: 'james.wilson@example.com',
    dob: '1961-09-18',
    address: '88 Heritage Way, Peoria, IL',
    coordinates: { lat: 40.6936, lng: -89.5890 },
    emergencyContact: {
      name: 'Linda Wilson',
      relationship: 'Spouse',
      phone: '+1 (555) 654-9871',
    },
    insurance: {
      provider: 'Medicare Senior Gold',
      policyNumber: 'MED-771924',
      validTill: '2029-01-01',
      coveragePercentage: 95,
    },
    medicalHistory: ['Osteoarthritis', 'Hyperlipidemia'],
    vitals: {
      bloodPressure: '130/84',
      heartRate: 72,
      temperature: 98.7,
      spO2: 98,
      weight: '76 kg',
      height: '172 cm',
      bmi: '25.7',
    },
    status: 'Active',
    registeredDate: '2025-03-18',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    documents: []
  },
  {
    id: 'PAT-1005',
    name: 'Amina Al-Mansoor',
    age: 8,
    gender: 'Female',
    bloodGroup: 'O-',
    phone: '+1 (555) 432-8765',
    email: 'amina.parents@example.com',
    dob: '2018-05-14',
    address: '310 Lakeview Terrace, Evanston, IL',
    coordinates: { lat: 42.0451, lng: -87.6877 },
    emergencyContact: {
      name: 'Tariq Al-Mansoor',
      relationship: 'Father',
      phone: '+1 (555) 432-8765',
    },
    insurance: {
      provider: 'Cigna Health',
      policyNumber: 'CIG-551029',
      validTill: '2027-08-20',
      coveragePercentage: 90,
    },
    medicalHistory: ['Childhood Eczema', 'Peanut Allergy'],
    vitals: {
      bloodPressure: '102/64',
      heartRate: 92,
      temperature: 98.5,
      spO2: 99,
      weight: '25 kg',
      height: '124 cm',
      bmi: '16.3',
    },
    status: 'Active',
    registeredDate: '2025-04-02',
    avatar: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=400',
    documents: []
  }
];

const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-2025-001',
    patientId: 'PAT-1001',
    patientName: 'Eleanor Vance',
    patientPhone: '+1 (555) 890-1234',
    patientEmail: 'eleanor.vance@example.com',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Evelyn Reed',
    department: 'Cardiovascular Sciences',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '10:30 AM',
    type: 'Follow-up Checkup',
    status: 'Scheduled',
    priority: 'Normal',
    fee: 150,
    paymentStatus: 'Paid',
    symptoms: 'Periodic palpitations and mild breathlessness upon heavy exertion.',
    notes: 'Review 24hr ECG holter report and medication adjustment.',
    createdAt: '2026-08-20T09:15:00Z',
  },
  {
    id: 'APT-2025-002',
    patientId: 'PAT-1002',
    patientName: 'Robert Chen',
    patientPhone: '+1 (555) 912-3456',
    patientEmail: 'robert.chen@example.com',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Marcus Vance',
    department: 'Neurological Institute',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '11:45 AM',
    type: 'Consultation',
    status: 'In-Progress',
    priority: 'High',
    fee: 180,
    paymentStatus: 'Paid',
    symptoms: 'Mild peripheral neuropathy symptoms in lower extremities.',
    notes: 'Schedule nerve conduction study.',
    createdAt: '2026-08-21T14:30:00Z',
  },
  {
    id: 'APT-2025-003',
    patientId: 'PAT-1003',
    patientName: 'Sophia Martinez',
    patientPhone: '+1 (555) 321-7654',
    patientEmail: 'sophia.martinez@example.com',
    doctorId: 'DOC-105',
    doctorName: 'Dr. Amara Okafor',
    department: 'Dermatology & Skin Science',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '02:15 PM',
    type: 'Routine Screening',
    status: 'Confirmed',
    priority: 'Normal',
    fee: 130,
    paymentStatus: 'Pending',
    symptoms: 'Annual skin mole mapping and dry skin breakout evaluation.',
    notes: 'Apply dermoscopic evaluation.',
    createdAt: '2026-08-22T11:00:00Z',
  },
  {
    id: 'APT-2025-004',
    patientId: 'PAT-1004',
    patientName: 'James Wilson',
    patientPhone: '+1 (555) 654-9870',
    patientEmail: 'james.wilson@example.com',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Julian Thorne',
    department: 'Orthopedic & Joint Institute',
    appointmentDate: '2026-08-25',
    appointmentTime: '09:00 AM',
    type: 'Post-Op Review',
    status: 'Scheduled',
    priority: 'Normal',
    fee: 160,
    paymentStatus: 'Paid',
    symptoms: 'Right knee joint stiffness and mobility assessment.',
    notes: 'Evaluate physiotherapy progression chart.',
    createdAt: '2026-08-23T16:00:00Z',
  },
  {
    id: 'APT-2025-005',
    patientId: 'PAT-1005',
    patientName: 'Amina Al-Mansoor',
    patientPhone: '+1 (555) 432-8765',
    patientEmail: 'amina.parents@example.com',
    doctorId: 'DOC-103',
    doctorName: 'Dr. Sarah Lin',
    department: 'Children & Adolescent Health',
    appointmentDate: '2026-08-26',
    appointmentTime: '01:30 PM',
    type: 'Vaccination & Wellness',
    status: 'Scheduled',
    priority: 'Low',
    fee: 120,
    paymentStatus: 'Pending',
    symptoms: 'Routine 8-year pediatric booster and growth metric check.',
    notes: 'Administer standard boosters.',
    createdAt: '2026-08-24T08:00:00Z',
  }
];

const INITIAL_PRESCRIPTIONS = [
  {
    id: 'RX-9081',
    appointmentId: 'APT-2025-001',
    patientId: 'PAT-1001',
    patientName: 'Eleanor Vance',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Evelyn Reed',
    date: '2026-08-24',
    diagnosis: 'Essential Hypertension & Cardiac Arrhythmia Prevention',
    medicines: [
      { name: 'Metoprolol Succinate ER', dosage: '50mg', frequency: 'Once Daily (Morning)', duration: '30 Days', instructions: 'Take with food or water' },
      { name: 'Amlodipine Besylate', dosage: '5mg', frequency: 'Once Daily (Evening)', duration: '30 Days', instructions: 'Monitor for ankle edema' },
      { name: 'CoQ10 Cardiovascular Support', dosage: '100mg', frequency: 'Once Daily', duration: '60 Days', instructions: 'Dietary supplement with meal' }
    ],
    generalAdvice: 'Limit dietary sodium to < 2,000 mg/day. Exercise 30 minutes 4x weekly. Maintain blood pressure log.',
    followUpDate: '2026-09-24',
    digitalSignature: 'Signed digitally by Dr. Evelyn Reed, MD, FACC (License #MED-88349)'
  },
  {
    id: 'RX-9082',
    appointmentId: 'APT-2025-002',
    patientId: 'PAT-1002',
    patientName: 'Robert Chen',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Marcus Vance',
    date: '2026-08-24',
    diagnosis: 'Diabetic Peripheral Neuropathy',
    medicines: [
      { name: 'Pregabalin (Lyrica)', dosage: '75mg', frequency: 'Twice Daily', duration: '14 Days', instructions: 'Take at bedtime to avoid daytime drowsiness' },
      { name: 'Methylcobalamin (B12)', dosage: '1500mcg', frequency: 'Once Daily', duration: '30 Days', instructions: 'Take with water after breakfast' }
    ],
    generalAdvice: 'Strict glycemic control (target HbA1c < 6.5%). Daily foot inspection for micro-trauma.',
    followUpDate: '2026-09-10',
    digitalSignature: 'Signed digitally by Dr. Marcus Vance, MD, PhD (License #MED-77102)'
  }
];

const INITIAL_LAB_REPORTS = [
  {
    id: 'LAB-5501',
    patientId: 'PAT-1001',
    patientName: 'Eleanor Vance',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Evelyn Reed',
    testName: 'Comprehensive Metabolic Panel & Lipid Profile',
    category: 'Biochemistry & Hematology',
    sampleDate: '2026-08-22',
    reportedDate: '2026-08-23',
    status: 'Completed',
    fastingRequired: true,
    results: [
      { parameter: 'Total Cholesterol', value: '185 mg/dL', normalRange: '< 200 mg/dL', status: 'Normal' },
      { parameter: 'HDL (Good)', value: '58 mg/dL', normalRange: '> 50 mg/dL', status: 'Normal' },
      { parameter: 'LDL (Bad)', value: '108 mg/dL', normalRange: '< 100 mg/dL', status: 'Borderline' },
      { parameter: 'Triglycerides', value: '142 mg/dL', normalRange: '< 150 mg/dL', status: 'Normal' },
      { parameter: 'Serum Creatinine', value: '0.9 mg/dL', normalRange: '0.6 - 1.1 mg/dL', status: 'Normal' },
      { parameter: 'Fasting Blood Sugar', value: '94 mg/dL', normalRange: '70 - 99 mg/dL', status: 'Normal' }
    ],
    technician: 'Lara Croft, Certified Medical Lab Scientist (MLS)',
    remarks: 'Lipid parameters show optimal HDL with slightly elevated LDL. Continue current cardioprotective dietary measures.',
    attachmentUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'LAB-5502',
    patientId: 'PAT-1002',
    patientName: 'Robert Chen',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Marcus Vance',
    testName: 'Hemoglobin A1c (Glycated Hb)',
    category: 'Endocrinology',
    sampleDate: '2026-08-23',
    reportedDate: '2026-08-24',
    status: 'Completed',
    fastingRequired: false,
    results: [
      { parameter: 'HbA1c', value: '7.1 %', normalRange: '< 5.7 % (Non-diabetic), < 7.0 % (Target)', status: 'Elevated' },
      { parameter: 'Estimated Avg Glucose (eAG)', value: '157 mg/dL', normalRange: '< 126 mg/dL', status: 'Elevated' }
    ],
    technician: 'David Miller, MLT',
    remarks: 'A1c moderately above optimal target. Clinical review for dosage titration indicated.',
    attachmentUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'LAB-5503',
    patientId: 'PAT-1004',
    patientName: 'James Wilson',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Julian Thorne',
    testName: 'Right Knee Digital Radiography (AP & Lateral)',
    category: 'Radiology & Imaging',
    sampleDate: '2026-08-24',
    reportedDate: null,
    status: 'Processing',
    fastingRequired: false,
    results: [],
    technician: 'Alex Rivera, RT(R)',
    remarks: 'Imaging scanned, undergoing radiologist review.',
    attachmentUrl: null
  }
];

const INITIAL_BILLING = [
  {
    id: 'INV-2025-101',
    patientId: 'PAT-1001',
    patientName: 'Eleanor Vance',
    patientEmail: 'eleanor.vance@example.com',
    invoiceDate: '2026-08-24',
    dueDate: '2026-09-07',
    items: [
      { description: 'Specialist Cardiology Consultation', quantity: 1, unitPrice: 150, total: 150 },
      { description: 'Comprehensive Metabolic Panel (Lab)', quantity: 1, unitPrice: 85, total: 85 },
      { description: '12-Lead Electrocardiogram (ECG)', quantity: 1, unitPrice: 65, total: 65 }
    ],
    subtotal: 300,
    insuranceCovered: 240, // 80%
    tax: 0,
    patientAmountDue: 60,
    status: 'Paid',
    paymentMethod: 'Credit Card (Visa •••• 4242)',
    paymentDate: '2026-08-24'
  },
  {
    id: 'INV-2025-102',
    patientId: 'PAT-1002',
    patientName: 'Robert Chen',
    patientEmail: 'robert.chen@example.com',
    invoiceDate: '2026-08-24',
    dueDate: '2026-09-08',
    items: [
      { description: 'Neurology Consultation', quantity: 1, unitPrice: 180, total: 180 },
      { description: 'Hemoglobin A1c Assay', quantity: 1, unitPrice: 50, total: 50 },
      { description: 'Prescription Dispensation (Pharmacy)', quantity: 1, unitPrice: 45, total: 45 }
    ],
    subtotal: 275,
    insuranceCovered: 220,
    tax: 0,
    patientAmountDue: 55,
    status: 'Paid',
    paymentMethod: 'Insurance Direct Pay',
    paymentDate: '2026-08-24'
  },
  {
    id: 'INV-2025-103',
    patientId: 'PAT-1003',
    patientName: 'Sophia Martinez',
    patientEmail: 'sophia.martinez@example.com',
    invoiceDate: '2026-08-24',
    dueDate: '2026-09-15',
    items: [
      { description: 'Dermatology Skin Examination', quantity: 1, unitPrice: 130, total: 130 },
      { description: 'Topical Cryotherapy Patch', quantity: 1, unitPrice: 45, total: 45 }
    ],
    subtotal: 175,
    insuranceCovered: 140,
    tax: 0,
    patientAmountDue: 35,
    status: 'Pending',
    paymentMethod: null,
    paymentDate: null
  },
  {
    id: 'INV-2025-104',
    patientId: 'PAT-1004',
    patientName: 'James Wilson',
    patientEmail: 'james.wilson@example.com',
    invoiceDate: '2026-08-24',
    dueDate: '2026-09-20',
    items: [
      { description: 'Orthopedic Joint Review', quantity: 1, unitPrice: 160, total: 160 },
      { description: 'Digital Radiography (Knee Series)', quantity: 1, unitPrice: 120, total: 120 },
      { description: 'Post-Operative Brace Support', quantity: 1, unitPrice: 75, total: 75 }
    ],
    subtotal: 355,
    insuranceCovered: 337.25, // 95%
    tax: 0,
    patientAmountDue: 17.75,
    status: 'Pending',
    paymentMethod: null,
    paymentDate: null
  }
];

const INITIAL_PHARMACY = [
  {
    id: 'MED-1001',
    name: 'Metoprolol Succinate ER',
    genericName: 'Metoprolol',
    category: 'Cardiovascular',
    dosageForm: 'Tablet',
    strength: '50mg',
    manufacturer: 'Astra BioPharma',
    batchNumber: 'BTH-8821',
    stockQuantity: 420,
    minThreshold: 100,
    unitPrice: 0.65,
    expiryDate: '2027-06-30',
    status: 'In-Stock',
    prescriptionRequired: true
  },
  {
    id: 'MED-1002',
    name: 'Amoxicillin Trihydrate',
    genericName: 'Amoxicillin',
    category: 'Antibiotics',
    dosageForm: 'Capsule',
    strength: '500mg',
    manufacturer: 'Pfizer Labs',
    batchNumber: 'BTH-9942',
    stockQuantity: 65,
    minThreshold: 150,
    unitPrice: 1.20,
    expiryDate: '2026-12-15',
    status: 'Low-Stock',
    prescriptionRequired: true
  },
  {
    id: 'MED-1003',
    name: 'Pregabalin (Lyrica)',
    genericName: 'Pregabalin',
    category: 'Neurological / Pain',
    dosageForm: 'Capsule',
    strength: '75mg',
    manufacturer: 'Viatris Healthcare',
    batchNumber: 'BTH-7730',
    stockQuantity: 280,
    minThreshold: 80,
    unitPrice: 1.75,
    expiryDate: '2027-09-20',
    status: 'In-Stock',
    prescriptionRequired: true
  },
  {
    id: 'MED-1004',
    name: 'Paracetamol / Acetaminophen',
    genericName: 'Acetaminophen',
    category: 'Analgesics / Antipyretic',
    dosageForm: 'Tablet',
    strength: '500mg',
    manufacturer: 'GSK Consumer',
    batchNumber: 'BTH-4419',
    stockQuantity: 1200,
    minThreshold: 300,
    unitPrice: 0.15,
    expiryDate: '2028-02-28',
    status: 'In-Stock',
    prescriptionRequired: false
  },
  {
    id: 'MED-1005',
    name: 'Atorvastatin Calcium',
    genericName: 'Atorvastatin',
    category: 'Lipid-Lowering',
    dosageForm: 'Tablet',
    strength: '20mg',
    manufacturer: 'Novartis Medical',
    batchNumber: 'BTH-3312',
    stockQuantity: 18,
    minThreshold: 100,
    unitPrice: 0.95,
    expiryDate: '2026-11-30',
    status: 'Critical',
    prescriptionRequired: true
  }
];

const INITIAL_BRANCHES = [
  {
    id: 'BR-1',
    name: 'BioCore Central Hospital & Trauma Hub',
    type: 'Main Campus / Tertiary Care',
    address: '600 N Michigan Ave, Chicago, IL 60611',
    coordinates: { lat: 41.8931, lng: -87.6243 },
    phone: '+1 (312) 555-0100',
    emergency24x7: true,
    totalBeds: 450,
    availableBeds: 62,
    icuBeds: 48,
    operatingTheatres: 14,
    departments: ['Cardiology', 'Neurology', 'Trauma & Emergency', 'Oncology', 'Pediatrics']
  },
  {
    id: 'BR-2',
    name: 'BioCore West Suburban Medical Pavilion',
    type: 'Regional Hospital & Outpatient Wing',
    address: '155 E Superior St, Chicago, IL 60611',
    coordinates: { lat: 41.8958, lng: -87.6225 },
    phone: '+1 (312) 555-0200',
    emergency24x7: true,
    totalBeds: 220,
    availableBeds: 34,
    icuBeds: 20,
    operatingTheatres: 8,
    departments: ['Orthopedics', 'Dermatology', 'Sports Medicine', 'Diagnostic Imaging']
  },
  {
    id: 'BR-3',
    name: 'BioCore Northshore Pediatric & Family Health Center',
    type: 'Specialized Children Clinic',
    address: '1000 Central St, Evanston, IL 60201',
    coordinates: { lat: 42.0632, lng: -87.6975 },
    phone: '+1 (847) 555-0300',
    emergency24x7: false,
    totalBeds: 90,
    availableBeds: 21,
    icuBeds: 10,
    operatingTheatres: 4,
    departments: ['Pediatrics', 'Neonatology', 'Adolescent Wellness', 'Child Psychiatry']
  }
];

const INITIAL_ACTIVITIES = [
  {
    id: 'ACT-1',
    type: 'appointment_created',
    title: 'New Appointment Scheduled',
    description: 'Eleanor Vance booked Follow-up with Dr. Evelyn Reed',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    icon: 'calendar',
    user: 'Eleanor Vance'
  },
  {
    id: 'ACT-2',
    type: 'lab_completed',
    title: 'Lab Report Verified',
    description: 'Comprehensive Metabolic Panel completed for Eleanor Vance',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    icon: 'flask',
    user: 'Lara Croft (MLS)'
  },
  {
    id: 'ACT-3',
    type: 'billing_paid',
    title: 'Invoice Paid',
    description: 'Invoice #INV-2025-101 ($60.00) paid via Visa',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    icon: 'receipt',
    user: 'Billing Desk'
  },
  {
    id: 'ACT-4',
    type: 'patient_registered',
    title: 'New Patient Registered',
    description: 'Amina Al-Mansoor admitted to Pediatric records',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    icon: 'user-plus',
    user: 'Reception'
  }
];

const INITIAL_USERS = [
  {
    id: 'USR-ADMIN',
    name: 'Dr. Arthur Sterling',
    email: 'admin@medpulse.org',
    role: 'Admin',
    department: 'Hospital Administration & Chief of Medicine',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'USR-DOC',
    name: 'Dr. Evelyn Reed',
    email: 'doctor@medpulse.org',
    role: 'Doctor',
    department: 'Cardiovascular Sciences',
    avatar: 'https://images.unsplash.com/photo-1594824813576-9653063f640f?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'USR-RECEPT',
    name: 'Jessica Gomez',
    email: 'reception@medpulse.org',
    role: 'Receptionist',
    department: 'Front Desk & Patient Admission',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'USR-PATIENT',
    name: 'Eleanor Vance',
    email: 'patient@medpulse.org',
    role: 'Patient',
    department: 'Cardiology Patient',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
  }
];

// Helper to initialize local storage
const SEED_VERSION = 'v3_verified_avatars';

export const initializeDatabase = () => {
  const currentVersion = localStorage.getItem('medpulse_seed_version');

  if (!localStorage.getItem(STORAGE_KEYS.DOCTORS) || currentVersion !== SEED_VERSION) {
    localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(INITIAL_DOCTORS));
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(INITIAL_PATIENTS));
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    localStorage.setItem('medpulse_seed_version', SEED_VERSION);
  }
  if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PRESCRIPTIONS)) {
    localStorage.setItem(STORAGE_KEYS.PRESCRIPTIONS, JSON.stringify(INITIAL_PRESCRIPTIONS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.LAB_REPORTS)) {
    localStorage.setItem(STORAGE_KEYS.LAB_REPORTS, JSON.stringify(INITIAL_LAB_REPORTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BILLING)) {
    localStorage.setItem(STORAGE_KEYS.BILLING, JSON.stringify(INITIAL_BILLING));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PHARMACY)) {
    localStorage.setItem(STORAGE_KEYS.PHARMACY, JSON.stringify(INITIAL_PHARMACY));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BRANCHES)) {
    localStorage.setItem(STORAGE_KEYS.BRANCHES, JSON.stringify(INITIAL_BRANCHES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(INITIAL_ACTIVITIES));
  }
};

export const resetDatabaseToDefaults = () => {
  localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(INITIAL_DOCTORS));
  localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(INITIAL_PATIENTS));
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(INITIAL_APPOINTMENTS));
  localStorage.setItem(STORAGE_KEYS.PRESCRIPTIONS, JSON.stringify(INITIAL_PRESCRIPTIONS));
  localStorage.setItem(STORAGE_KEYS.LAB_REPORTS, JSON.stringify(INITIAL_LAB_REPORTS));
  localStorage.setItem(STORAGE_KEYS.BILLING, JSON.stringify(INITIAL_BILLING));
  localStorage.setItem(STORAGE_KEYS.PHARMACY, JSON.stringify(INITIAL_PHARMACY));
  localStorage.setItem(STORAGE_KEYS.BRANCHES, JSON.stringify(INITIAL_BRANCHES));
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(INITIAL_ACTIVITIES));
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  return true;
};

// Generic Local Database Operations
export const getCollection = (key) => {
  initializeDatabase();
  const data = localStorage.getItem(STORAGE_KEYS[key] || key);
  return data ? JSON.parse(data) : [];
};

export const setCollection = (key, data) => {
  localStorage.setItem(STORAGE_KEYS[key] || key, JSON.stringify(data));
};

export const addItemToCollection = (key, item) => {
  const list = getCollection(key);
  const updated = [item, ...list];
  setCollection(key, updated);
  return item;
};

export const updateItemInCollection = (key, id, updates) => {
  const list = getCollection(key);
  const index = list.findIndex((i) => i.id === id);
  if (index === -1) return null;
  const updatedItem = { ...list[index], ...updates };
  list[index] = updatedItem;
  setCollection(key, list);
  return updatedItem;
};

export const deleteItemFromCollection = (key, id) => {
  const list = getCollection(key);
  const filtered = list.filter((i) => i.id !== id);
  setCollection(key, filtered);
  return true;
};

export { STORAGE_KEYS };

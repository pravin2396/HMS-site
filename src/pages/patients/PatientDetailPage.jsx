import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import {
  ArrowLeft,
  Calendar,
  FileText,
  FlaskConical,
  Receipt,
  HeartPulse,
  Activity,
  Shield,
  Phone,
  Mail,
  MapPin,
  Upload,
  Eye,
  Plus,
  Clock,
  Printer,
  Edit2,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Badge, Modal } from '../../components/common/UIComponents';
import { Tabs } from '../../components/common/DataDisplay';
import { Avatar } from '../../components/common/Avatar';
import { FileUploadModal, DocumentPreviewModal } from '../../components/uploads/FileUploadComponents';
import { PatientFormModal } from './PatientFormModal';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const PatientDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    patients,
    appointments,
    prescriptions,
    labReports,
    invoices,
    updatePatient,
    payInvoice,
  } = useHospital();

  const patient = patients.find((p) => p.id === id);

  const [activeTab, setActiveTab] = useState('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewDocument, setPreviewDocument] = useState(null);

  if (!patient) {
    return (
      <div className="text-center py-16 space-y-4">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Patient Not Found</h3>
        <p className="text-xs text-slate-500">The requested patient ID "{id}" does not exist in the database.</p>
        <Button variant="primary" icon={ArrowLeft} onClick={() => navigate('/patients')}>
          Back to Patient Directory
        </Button>
      </div>
    );
  }

  // Linked Patient Records
  const patientAppointments = appointments.filter((a) => a.patientId === patient.id);
  const patientPrescriptions = prescriptions.filter((p) => p.patientId === patient.id);
  const patientLabReports = labReports.filter((l) => l.patientId === patient.id);
  const patientInvoices = invoices.filter((i) => i.patientId === patient.id);
  const patientDocuments = patient.documents || [];

  const handleDocumentUploaded = async (newDoc) => {
    const updatedDocs = [newDoc, ...patientDocuments];
    await updatePatient(patient.id, { ...patient, documents: updatedDocs });
  };

  const handlePrint = () => {
    window.print();
  };

  const tabItems = [
    { id: 'overview', label: '360° Overview & Vitals', icon: Activity },
    { id: 'appointments', label: 'Appointments', count: patientAppointments.length, icon: Calendar },
    { id: 'prescriptions', label: 'Prescriptions', count: patientPrescriptions.length, icon: FileText },
    { id: 'lab', label: 'Lab Reports', count: patientLabReports.length, icon: FlaskConical },
    { id: 'billing', label: 'Invoices & Billing', count: patientInvoices.length, icon: Receipt },
    { id: 'documents', label: 'Medical Documents', count: patientDocuments.length, icon: Upload },
  ];

  return (
    <div className="space-y-6">
      {/* Back Link & Quick Actions */}
      <div className="flex items-center justify-between no-print">
        <button
          onClick={() => navigate('/patients')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Patient List
        </button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={Printer} onClick={handlePrint}>
            Print Patient Summary
          </Button>
          <Button variant="secondary" size="sm" icon={Edit2} onClick={() => setIsEditModalOpen(true)}>
            Edit Demographics
          </Button>
          <Button variant="primary" size="sm" icon={Upload} onClick={() => setIsUploadModalOpen(true)}>
            Upload Document
          </Button>
        </div>
      </div>

      {/* Patient Header Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Avatar
              src={patient.avatar}
              name={patient.name}
              size="xl"
              className="border-2 border-emerald-500 shadow-md"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {patient.name}
                </h1>
                <span className={`px-3 py-0.5 rounded-full text-xs font-extrabold border ${getStatusBadgeColor(patient.status)}`}>
                  {patient.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50">
                  {patient.bloodGroup}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                ID: <strong className="text-emerald-600 dark:text-emerald-400">{patient.id}</strong> · {patient.gender} · {patient.age} Years Old · Admitted {formatDate(patient.registeredDate)}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300 mt-2">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-400" /> {patient.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-400" /> {patient.email}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-emerald-500" /> {patient.address}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 text-right min-w-[200px]">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Insurance Coverage</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{patient.insurance?.provider || 'Self Pay'}</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{patient.insurance?.coveragePercentage || 80}% Co-Pay Verified</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab Content */}
      <div className="animate-fade-in">
        {/* ================= OVERVIEW TAB ================= */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Vitals & Medical History */}
            <div className="lg:col-span-2 space-y-6">
              {/* Vitals Summary Card */}
              <Card title="Current Clinical Vitals" subtitle="Recorded during most recent check-in">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-slate-850 border border-emerald-100 dark:border-slate-800">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Blood Pressure</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white mt-1">
                      {patient.vitals?.bloodPressure || '120/80'} <span className="text-[10px] text-slate-400 font-normal">mmHg</span>
                    </p>
                    <span className="text-[10px] text-emerald-600 font-bold">Optimal</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-slate-850 border border-blue-100 dark:border-slate-800">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Heart Rate</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white mt-1">
                      {patient.vitals?.heartRate || 72} <span className="text-[10px] text-slate-400 font-normal">BPM</span>
                    </p>
                    <span className="text-[10px] text-blue-600 font-bold">Resting Normal</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-purple-50/50 dark:bg-slate-850 border border-purple-100 dark:border-slate-800">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Blood Oxygen (SpO2)</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white mt-1">
                      {patient.vitals?.spO2 || 99} <span className="text-[10px] text-slate-400 font-normal">%</span>
                    </p>
                    <span className="text-[10px] text-purple-600 font-bold">Excellent</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-slate-850 border border-amber-100 dark:border-slate-800">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Body Temp</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white mt-1">
                      {patient.vitals?.temperature || 98.6} <span className="text-[10px] text-slate-400 font-normal">°F</span>
                    </p>
                    <span className="text-[10px] text-amber-600 font-bold">Afebrile</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 text-[11px]">Weight:</span>{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{patient.vitals?.weight || '70 kg'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Height:</span>{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{patient.vitals?.height || '170 cm'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Calculated BMI:</span>{' '}
                    <strong className="text-emerald-600 dark:text-emerald-400">{patient.vitals?.bmi || '24.2'} (Normal)</strong>
                  </div>
                </div>
              </Card>

              {/* Medical History & Allergies */}
              <Card title="Medical History & Chronic Diagnoses">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Diagnosed Conditions</p>
                    <div className="flex flex-wrap gap-2">
                      {patient.medicalHistory?.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right 1 Col: Emergency Contact & OpenStreetMap Address Location */}
            <div className="space-y-6">
              {/* Emergency Contact */}
              <Card title="Emergency Contact">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Name:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{patient.emergencyContact?.name || 'N/A'}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Relationship:</span>
                    <span className="text-slate-700 dark:text-slate-300">{patient.emergencyContact?.relationship || 'Spouse'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone:</span>
                    <span className="font-mono text-emerald-600 font-semibold">{patient.emergencyContact?.phone || 'N/A'}</span>
                  </div>
                </div>
              </Card>

              {/* Patient Residential Map */}
              <Card title="Patient Residential Map" subtitle="OpenStreetMap Geocoded Coordinates">
                <div className="h-48 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 relative z-0">
                  <MapContainer
                    center={patient.coordinates ? [patient.coordinates.lat, patient.coordinates.lng] : [41.8781, -87.6298]}
                    zoom={13}
                    scrollWheelZoom={false}
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {patient.coordinates && (
                      <Marker position={[patient.coordinates.lat, patient.coordinates.lng]}>
                        <Popup>{patient.name}'s Residence</Popup>
                      </Marker>
                    )}
                  </MapContainer>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">{patient.address}</span>
                </p>
              </Card>
            </div>
          </div>
        )}

        {/* ================= APPOINTMENTS TAB ================= */}
        {activeTab === 'appointments' && (
          <Card title="Appointment History" subtitle="Consultation timeline">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {patientAppointments.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No appointments recorded for this patient.</p>
              ) : (
                patientAppointments.map((apt) => (
                  <div key={apt.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{apt.type}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadgeColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Attending: <strong>{apt.doctorName}</strong> ({apt.department})
                      </p>
                      <p className="text-xs text-slate-400">Symptoms: {apt.symptoms}</p>
                    </div>
                    <div className="text-right text-xs">
                      <div className="font-bold text-slate-800 dark:text-slate-200">{formatDate(apt.appointmentDate)}</div>
                      <div className="text-slate-400">{apt.appointmentTime}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {/* ================= PRESCRIPTIONS TAB ================= */}
        {activeTab === 'prescriptions' && (
          <Card title="Prescriptions Issued" subtitle="Active medication regimens">
            <div className="space-y-4">
              {patientPrescriptions.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No prescriptions found.</p>
              ) : (
                patientPrescriptions.map((rx) => (
                  <div key={rx.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">{rx.id}</span>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{rx.diagnosis}</h4>
                      </div>
                      <div className="text-right text-xs">
                        <p className="text-slate-400">{formatDate(rx.date)}</p>
                        <p className="font-semibold text-slate-700 dark:text-slate-300">{rx.doctorName}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Prescribed Medicines</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {rx.medicines?.map((med, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                            <p className="font-bold text-slate-800 dark:text-slate-200">{med.name}</p>
                            <p className="text-[11px] text-emerald-600 font-semibold">{med.dosage} · {med.frequency}</p>
                            <p className="text-[10px] text-slate-400 mt-1">Duration: {med.duration}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 italic">Advice: {rx.generalAdvice}</p>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {/* ================= LAB REPORTS TAB ================= */}
        {activeTab === 'lab' && (
          <Card title="Diagnostic & Laboratory Reports">
            <div className="space-y-4">
              {patientLabReports.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No lab reports found.</p>
              ) : (
                patientLabReports.map((lab) => (
                  <div key={lab.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm">{lab.testName}</h4>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadgeColor(lab.status)}`}>
                            {lab.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{lab.category} · Sample Date: {formatDate(lab.sampleDate)}</p>
                      </div>
                      {lab.attachmentUrl && (
                        <Button
                          variant="outline"
                          size="xs"
                          icon={Eye}
                          onClick={() => setPreviewDocument({ name: lab.testName, url: lab.attachmentUrl, type: 'image/png' })}
                        >
                          View Scan
                        </Button>
                      )}
                    </div>

                    {lab.results?.length > 0 && (
                      <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-semibold">
                            <tr>
                              <th className="p-2.5">Parameter</th>
                              <th className="p-2.5">Value</th>
                              <th className="p-2.5">Normal Reference Range</th>
                              <th className="p-2.5">Result Evaluation</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {lab.results.map((res, idx) => (
                              <tr key={idx}>
                                <td className="p-2.5 font-medium">{res.parameter}</td>
                                <td className="p-2.5 font-bold text-emerald-600">{res.value}</td>
                                <td className="p-2.5 text-slate-400">{res.normalRange}</td>
                                <td className="p-2.5">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    res.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                  }`}>
                                    {res.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <p className="text-xs text-slate-500">Remarks: {lab.remarks || 'No remarks.'}</p>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {/* ================= BILLING & INVOICES TAB ================= */}
        {activeTab === 'billing' && (
          <Card title="Billing History & Invoices">
            <div className="space-y-4">
              {patientInvoices.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No invoices issued for this patient.</p>
              ) : (
                patientInvoices.map((inv) => (
                  <div key={inv.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">{inv.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadgeColor(inv.status)}`}>
                          {inv.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Invoice Date: {formatDate(inv.invoiceDate)} · Due: {formatDate(inv.dueDate)}</p>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-2 space-y-0.5">
                        {inv.items?.map((item, idx) => (
                          <div key={idx}>• {item.description} ({formatCurrency(item.total)})</div>
                        ))}
                      </div>
                    </div>

                    <div className="text-right space-y-2">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Total Amount</p>
                        <p className="text-lg font-black text-slate-900 dark:text-white">{formatCurrency(inv.subtotal)}</p>
                        <p className="text-xs text-emerald-600 font-semibold">Patient Due: {formatCurrency(inv.patientAmountDue)}</p>
                      </div>
                      {inv.status === 'Pending' && (
                        <Button
                          variant="primary"
                          size="xs"
                          onClick={() => payInvoice(inv.id, 'Credit Card (Terminal)')}
                        >
                          Pay Invoice Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {/* ================= CLOUDINARY DOCUMENTS TAB ================= */}
        {activeTab === 'documents' && (
          <Card
            title="Cloudinary Uploaded Clinical Documents"
            subtitle="Prescription scans, X-rays, lab PDFs, and insurance cards"
            headerAction={
              <Button variant="primary" size="xs" icon={Upload} onClick={() => setIsUploadModalOpen(true)}>
                Upload New Document
              </Button>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {patientDocuments.length === 0 ? (
                <div className="col-span-full py-8 text-center text-slate-400 text-xs">
                  <Upload className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                  No documents uploaded yet for this patient.
                </div>
              ) : (
                patientDocuments.map((doc, idx) => (
                  <div
                    key={doc.id || idx}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {doc.category || 'Clinical Document'}
                      </span>
                      <span className="text-[10px] text-slate-400">{doc.size || '1.2 MB'}</span>
                    </div>
                    <p className="font-bold text-slate-800 dark:text-slate-200 text-xs truncate">{doc.name}</p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800 text-xs">
                      <span className="text-[10px] text-slate-400">{formatDate(doc.uploadDate || doc.uploadedAt)}</span>
                      <button
                        onClick={() => setPreviewDocument(doc)}
                        className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}
      </div>

      {/* Edit Patient Modal */}
      <PatientFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        initialData={patient}
        onSubmitPatient={async (data) => {
          await updatePatient(patient.id, data);
        }}
      />

      {/* Upload Document Modal */}
      <FileUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadComplete={handleDocumentUploaded}
      />

      {/* Document Previewer */}
      <DocumentPreviewModal
        isOpen={!!previewDocument}
        onClose={() => setPreviewDocument(null)}
        document={previewDocument}
      />
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  FlaskConical,
  Plus,
  Search,
  Eye,
  CheckCircle,
  Clock,
  Upload,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal, Badge } from '../../components/common/UIComponents';
import { Table } from '../../components/common/DataDisplay';
import { DocumentPreviewModal, FileUploadModal } from '../../components/uploads/FileUploadComponents';
import { labReportSchema } from '../../utils/validators';
import { formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const CreateLabReportModal = ({ isOpen, onClose }) => {
  const { patients, doctors, createLabReport } = useHospital();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(labReportSchema),
    defaultValues: {
      patientId: '',
      doctorId: '',
      testName: 'Complete Blood Count (CBC) with Differential',
      category: 'Hematology',
      technician: 'Lara Croft, MLS',
      status: 'Completed',
      remarks: 'All parameters within normal clinical ranges.',
    },
  });

  const onSubmit = async (data) => {
    const patient = patients.find((p) => p.id === data.patientId);
    const doctor = doctors.find((d) => d.id === data.doctorId);

    const payload = {
      ...data,
      patientName: patient?.name || 'Patient',
      doctorName: doctor?.name || 'Doctor',
      sampleDate: new Date().toISOString().split('T')[0],
      results: [
        { parameter: 'White Blood Cell (WBC)', value: '6.4 x10^3/uL', normalRange: '4.5 - 11.0', status: 'Normal' },
        { parameter: 'Red Blood Cell (RBC)', value: '4.82 x10^6/uL', normalRange: '4.30 - 5.90', status: 'Normal' },
        { parameter: 'Hemoglobin', value: '14.6 g/dL', normalRange: '13.5 - 17.5', status: 'Normal' },
        { parameter: 'Platelets', value: '250 x10^3/uL', normalRange: '150 - 450', status: 'Normal' },
      ],
      attachmentUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800',
    };

    await createLabReport(payload);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log Diagnostic Lab Investigation" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select label="Select Patient *" {...register('patientId')} error={errors.patientId?.message}>
          <option value="">-- Choose Patient --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.id})
            </option>
          ))}
        </Select>

        <Select label="Ordering Doctor *" {...register('doctorId')} error={errors.doctorId?.message}>
          <option value="">-- Choose Doctor --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Test Name *"
            placeholder="e.g. Lipid Panel, HbA1c"
            {...register('testName')}
            error={errors.testName?.message}
          />
          <Select label="Category *" {...register('category')} error={errors.category?.message}>
            <option value="Hematology">Hematology</option>
            <option value="Biochemistry & Metabolic">Biochemistry & Metabolic</option>
            <option value="Endocrinology">Endocrinology</option>
            <option value="Radiology & Imaging">Radiology & Imaging</option>
            <option value="Microbiology & Serology">Microbiology & Serology</option>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Lab Technician / MLS *"
            placeholder="e.g. David Miller, MLT"
            {...register('technician')}
            error={errors.technician?.message}
          />
          <Select label="Report Status *" {...register('status')} error={errors.status?.message}>
            <option value="Completed">Completed (Auto-Email Patient)</option>
            <option value="Processing">Processing / In Analysis</option>
            <option value="Pending">Pending Sample Draw</option>
          </Select>
        </div>

        <Input
          label="Pathologist / Technician Remarks"
          placeholder="e.g. Specimen verified. Optimal results."
          {...register('remarks')}
        />

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting}>
            Save Lab Report
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const LabReportListPage = () => {
  const { labReports, updateLabReport } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);

  const filtered = useMemo(() => {
    return labReports.filter(
      (l) =>
        searchTerm === '' ||
        l.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [labReports, searchTerm]);

  const columns = [
    {
      key: 'id',
      header: 'Report ID',
      render: (val) => <span className="font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400">{val}</span>,
    },
    {
      key: 'testName',
      header: 'Test & Category',
      render: (_, row) => (
        <div>
          <p className="font-bold text-slate-900 dark:text-white text-xs">{row.testName}</p>
          <p className="text-[11px] text-slate-400">{row.category}</p>
        </div>
      ),
    },
    {
      key: 'patientName',
      header: 'Patient Name',
      render: (val) => <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">{val}</span>,
    },
    {
      key: 'sampleDate',
      header: 'Sample Date',
      render: (val) => <span className="text-xs text-slate-400">{formatDate(val)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (val) => (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${getStatusBadgeColor(val)}`}>
          {val}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
          {row.status !== 'Completed' && (
            <button
              onClick={() => updateLabReport(row.id, { status: 'Completed', reportedDate: new Date().toISOString().split('T')[0] })}
              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 text-xs font-semibold flex items-center gap-1"
            >
              <CheckCircle className="w-4 h-4" /> Verify
            </button>
          )}
          <Button
            variant="outline"
            size="xs"
            icon={Eye}
            onClick={() => setSelectedReport(row)}
          >
            View Details
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FlaskConical className="w-7 h-7 text-emerald-500" /> Laboratory & Diagnostics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Pathology sample tracking, test parameters, normal reference ranges, and automated patient alerts
          </p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsCreateOpen(true)}>
          New Lab Test
        </Button>
      </div>

      <div className="glass-card rounded-2xl p-4">
        <Input
          icon={Search}
          placeholder="Search by test name, patient, category, or Lab ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No laboratory reports match your query" />

      <CreateLabReportModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

      {/* Lab Report Detail Modal */}
      {selectedReport && (
        <Modal
          isOpen={!!selectedReport}
          onClose={() => setSelectedReport(null)}
          title={`Diagnostic Report — ${selectedReport.testName}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-600">{selectedReport.id}</span>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{selectedReport.testName}</h4>
                <p className="text-xs text-slate-400">{selectedReport.category}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadgeColor(selectedReport.status)}`}>
                {selectedReport.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400">Patient:</span>{' '}
                <strong className="text-slate-900 dark:text-white">{selectedReport.patientName}</strong>
              </div>
              <div>
                <span className="text-slate-400">Technician:</span>{' '}
                <strong className="text-slate-900 dark:text-white">{selectedReport.technician}</strong>
              </div>
            </div>

            {selectedReport.results?.length > 0 && (
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-850 font-semibold uppercase text-slate-500">
                    <tr>
                      <th className="p-3">Assayed Parameter</th>
                      <th className="p-3">Result</th>
                      <th className="p-3">Standard Reference</th>
                      <th className="p-3">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {selectedReport.results.map((r, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-semibold">{r.parameter}</td>
                        <td className="p-3 font-bold text-emerald-600">{r.value}</td>
                        <td className="p-3 text-slate-400">{r.normalRange}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            r.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">Pathology Remarks:</span>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">{selectedReport.remarks || 'Specimen processed as per protocol.'}</p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setSelectedReport(null)}>
                Close Report
              </Button>
            </div>
          </div>
        </Modal>
      )}

      <DocumentPreviewModal isOpen={!!previewDoc} onClose={() => setPreviewDoc(null)} document={previewDoc} />
    </div>
  );
};

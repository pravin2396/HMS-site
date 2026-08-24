import React, { useState, useMemo } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  FileText,
  Plus,
  Search,
  Printer,
  Trash2,
  Eye,
  CheckCircle2,
  Stethoscope,
  Pill,
  HeartPulse,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal } from '../../components/common/UIComponents';
import { Table } from '../../components/common/DataDisplay';
import { prescriptionSchema } from '../../utils/validators';
import { formatDate } from '../../utils/formatters';

export const CreatePrescriptionModal = ({ isOpen, onClose }) => {
  const { patients, doctors, createPrescription } = useHospital();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(prescriptionSchema),
    defaultValues: {
      patientId: '',
      doctorId: '',
      diagnosis: '',
      medicines: [
        { name: 'Metoprolol Succinate ER', dosage: '50mg', frequency: 'Once Daily', duration: '30 Days', instructions: 'Take with breakfast' },
      ],
      generalAdvice: 'Drink plenty of fluids, rest adequately, and follow a balanced low-sodium diet.',
      followUpDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().split('T')[0],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'medicines',
  });

  const onSubmit = async (data) => {
    const patient = patients.find((p) => p.id === data.patientId);
    const doctor = doctors.find((d) => d.id === data.doctorId);

    const payload = {
      ...data,
      patientName: patient?.name || 'Patient',
      doctorName: doctor?.name || 'Doctor',
      digitalSignature: `Digitally signed by ${doctor?.name || 'Doctor'}, MD (License #${doctor?.id || 'MED-001'})`,
    };

    await createPrescription(payload);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Issue Medical Prescription (Rx)" maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Select Patient *" {...register('patientId')} error={errors.patientId?.message}>
            <option value="">-- Choose Patient --</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </Select>

          <Select label="Prescribing Doctor *" {...register('doctorId')} error={errors.doctorId?.message}>
            <option value="">-- Choose Doctor --</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.specialization}
              </option>
            ))}
          </Select>
        </div>

        <Input
          label="Clinical Diagnosis *"
          placeholder="e.g. Acute Bronchitis, Essential Hypertension"
          {...register('diagnosis')}
          error={errors.diagnosis?.message}
        />

        {/* Dynamic Medicines Rows */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Prescribed Medications & Dosages *
            </label>
            <button
              type="button"
              onClick={() => append({ name: '', dosage: '', frequency: 'Once Daily', duration: '7 Days', instructions: '' })}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Another Medicine
            </button>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto p-1">
            {fields.map((field, idx) => (
              <div key={field.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600">Medicine #{idx + 1}</span>
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      className="p-1 text-slate-400 hover:text-rose-500 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className="sm:col-span-2">
                    <Input
                      placeholder="Medicine Name (e.g. Amoxicillin)"
                      {...register(`medicines.${idx}.name`)}
                      error={errors.medicines?.[idx]?.name?.message}
                    />
                  </div>
                  <Input
                    placeholder="Dosage (e.g. 500mg)"
                    {...register(`medicines.${idx}.dosage`)}
                    error={errors.medicines?.[idx]?.dosage?.message}
                  />
                  <Input
                    placeholder="Frequency (e.g. 2x Daily)"
                    {...register(`medicines.${idx}.frequency`)}
                    error={errors.medicines?.[idx]?.frequency?.message}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    placeholder="Duration (e.g. 10 Days)"
                    {...register(`medicines.${idx}.duration`)}
                    error={errors.medicines?.[idx]?.duration?.message}
                  />
                  <Input
                    placeholder="Special Instructions (e.g. After meals)"
                    {...register(`medicines.${idx}.instructions`)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="General Physician Advice"
            placeholder="e.g. Avoid strenuous exercise, maintain hydration"
            {...register('generalAdvice')}
          />
          <Input
            label="Follow-up Date"
            type="date"
            {...register('followUpDate')}
          />
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting}>
            Generate Rx & Notify Patient
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const PrescriptionListPage = () => {
  const { prescriptions } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedRx, setSelectedRx] = useState(null);

  const filtered = useMemo(() => {
    return prescriptions.filter(
      (rx) =>
        searchTerm === '' ||
        rx.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rx.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rx.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rx.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [prescriptions, searchTerm]);

  const columns = [
    {
      key: 'id',
      header: 'Prescription ID',
      render: (val) => <span className="font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400">{val}</span>,
    },
    {
      key: 'patientName',
      header: 'Patient Name',
      render: (val) => <span className="font-bold text-slate-900 dark:text-white text-xs">{val}</span>,
    },
    {
      key: 'doctorName',
      header: 'Prescribed By',
      render: (val) => <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{val}</span>,
    },
    {
      key: 'diagnosis',
      header: 'Diagnosis',
      render: (val) => <span className="text-xs text-slate-600 dark:text-slate-300 truncate max-w-xs">{val}</span>,
    },
    {
      key: 'date',
      header: 'Issued Date',
      render: (val) => <span className="text-xs text-slate-400">{formatDate(val)}</span>,
    },
    {
      key: 'medicines',
      header: 'Medications Count',
      render: (val) => (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/50">
          <Pill className="w-3 h-3" /> {val?.length || 0} Meds
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (_, row) => (
        <Button
          variant="outline"
          size="xs"
          icon={Eye}
          onClick={() => setSelectedRx(row)}
        >
          View Rx Sheet
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-emerald-500" /> Medical Prescriptions (Rx)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Create itemized medicine orders with digital signatures, auto-notifications, and print layouts
          </p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsCreateOpen(true)}>
          Issue New Prescription
        </Button>
      </div>

      <div className="glass-card rounded-2xl p-4">
        <Input
          icon={Search}
          placeholder="Search prescriptions by patient, doctor, diagnosis, or Rx ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No prescriptions found" />

      <CreatePrescriptionModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

      {/* Printable Prescription Modal */}
      {selectedRx && (
        <Modal
          isOpen={!!selectedRx}
          onClose={() => setSelectedRx(null)}
          title={`Prescription Sheet — ${selectedRx.id}`}
          maxWidth="max-w-2xl"
        >
          <div className="printable-area space-y-6 bg-white dark:bg-slate-900 p-4">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-emerald-500 pb-4">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">BIOCORE HEALTH SYSTEM</h3>
                <p className="text-xs text-slate-500">Comprehensive Clinical Care & Pharmacy Services</p>
                <p className="text-xs text-emerald-600 font-bold mt-1">Attending: {selectedRx.doctorName}</p>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-black text-emerald-600">{selectedRx.id}</span>
                <p className="text-xs text-slate-400 mt-0.5">Date: {formatDate(selectedRx.date)}</p>
              </div>
            </div>

            {/* Patient Header */}
            <div className="grid grid-cols-2 gap-4 p-3 bg-slate-50 dark:bg-slate-850 rounded-xl text-xs">
              <div>
                <span className="text-slate-400">Patient Name:</span>{' '}
                <strong className="text-slate-900 dark:text-white">{selectedRx.patientName}</strong>
              </div>
              <div>
                <span className="text-slate-400">Diagnosis:</span>{' '}
                <strong className="text-emerald-600 dark:text-emerald-400">{selectedRx.diagnosis}</strong>
              </div>
            </div>

            {/* Medicines List */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-base font-bold text-slate-900 dark:text-white">
                <span>℞</span> <span>Medication Regimen</span>
              </div>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-850 text-slate-500 font-semibold uppercase">
                    <tr>
                      <th className="p-3">Drug / Strength</th>
                      <th className="p-3">Dosage & Frequency</th>
                      <th className="p-3">Duration</th>
                      <th className="p-3">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {selectedRx.medicines?.map((m, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{m.name}</td>
                        <td className="p-3 text-emerald-600 font-semibold">{m.dosage} ({m.frequency})</td>
                        <td className="p-3 text-slate-500">{m.duration}</td>
                        <td className="p-3 text-slate-500 italic">{m.instructions || 'As directed'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Advice & Signature */}
            <div className="pt-2 space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>General Advice:</strong> {selectedRx.generalAdvice || 'Follow dosage accurately.'}
              </p>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-end text-xs">
                <div>
                  <p className="text-[10px] text-slate-400">Follow-up Consultation:</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{formatDate(selectedRx.followUpDate)}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[11px] text-emerald-600 font-semibold">{selectedRx.digitalSignature}</p>
                  <p className="text-[10px] text-slate-400">Electronic Prescription Verification Code: MED-VER-{Date.now().toString().slice(-6)}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 no-print">
              <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
                Print Prescription
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelectedRx(null)}>
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

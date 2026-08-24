import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Calendar,
  Clock,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  PlayCircle,
  Filter,
  User,
  Stethoscope,
  Phone,
  Mail,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal, Badge } from '../../components/common/UIComponents';
import { Table } from '../../components/common/DataDisplay';
import { appointmentSchema } from '../../utils/validators';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const BookAppointmentModal = ({ isOpen, onClose }) => {
  const { patients, doctors, bookAppointment } = useHospital();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(appointmentSchema),
    defaultValues: {
      patientId: '',
      doctorId: '',
      appointmentDate: new Date().toISOString().split('T')[0],
      appointmentTime: '10:00 AM',
      type: 'General Checkup',
      symptoms: '',
      notes: '',
    },
  });

  const selectedDoctorId = watch('doctorId');
  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  const onSubmit = async (data) => {
    const patient = patients.find((p) => p.id === data.patientId);
    const doctor = doctors.find((d) => d.id === data.doctorId);

    const payload = {
      ...data,
      patientName: patient?.name || 'Patient',
      patientPhone: patient?.phone || '',
      patientEmail: patient?.email || '',
      doctorName: doctor?.name || 'Doctor',
      department: doctor?.department || 'General Medicine',
      fee: doctor?.consultationFee || 120,
      priority: 'Normal',
      paymentStatus: 'Pending',
    };

    await bookAppointment(payload);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Book Clinical Appointment" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Patient Selection */}
        <Select label="Select Patient *" {...register('patientId')} error={errors.patientId?.message}>
          <option value="">-- Choose Patient --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.id} · {p.bloodGroup} · {p.phone})
            </option>
          ))}
        </Select>

        {/* Doctor Selection */}
        <Select label="Select Attending Physician *" {...register('doctorId')} error={errors.doctorId?.message}>
          <option value="">-- Choose Doctor / Specialist --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.specialization} ({d.department})
            </option>
          ))}
        </Select>

        {/* Date and Time Slot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Appointment Date *"
            type="date"
            {...register('appointmentDate')}
            error={errors.appointmentDate?.message}
          />

          <Select label="Time Slot *" {...register('appointmentTime')} error={errors.appointmentTime?.message}>
            <option value="09:00 AM">09:00 AM - 09:30 AM</option>
            <option value="10:00 AM">10:00 AM - 10:30 AM</option>
            <option value="11:15 AM">11:15 AM - 11:45 AM</option>
            <option value="01:30 PM">01:30 PM - 02:00 PM</option>
            <option value="02:30 PM">02:30 PM - 03:00 PM</option>
            <option value="03:45 PM">03:45 PM - 04:15 PM</option>
            <option value="04:30 PM">04:30 PM - 05:00 PM</option>
          </Select>
        </div>

        {/* Appointment Type */}
        <Select label="Appointment Type *" {...register('type')} error={errors.type?.message}>
          <option value="General Consultation">General Consultation</option>
          <option value="Specialist Follow-up">Specialist Follow-up</option>
          <option value="Routine Screening">Routine Screening</option>
          <option value="Post-Op Evaluation">Post-Op Evaluation</option>
          <option value="Emergency Walk-in">Emergency Walk-in</option>
        </Select>

        {/* Symptoms & Chief Complaint */}
        <Input
          label="Chief Complaint / Symptoms *"
          placeholder="e.g. Recurrent headaches, chest tightness, routine follow-up"
          {...register('symptoms')}
          error={errors.symptoms?.message}
        />

        {selectedDoctor && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-300">Consultation Fee:</span>
            <strong className="text-emerald-600 dark:text-emerald-400 text-sm">
              {formatCurrency(selectedDoctor.consultationFee)}
            </strong>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting}>
            Confirm & Send Email Notice
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const AppointmentListPage = () => {
  const { appointments, updateAppointmentStatus } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [cancelModalApt, setCancelModalApt] = useState(null);
  const [cancelReason, setCancelReason] = useState('');

  const filteredAppointments = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesSearch =
        searchTerm === '' ||
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.department.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, searchTerm, statusFilter]);

  const handleCancel = async () => {
    if (cancelModalApt) {
      await updateAppointmentStatus(cancelModalApt.id, 'Cancelled', cancelReason || 'Cancelled by clinic');
      setCancelModalApt(null);
      setCancelReason('');
    }
  };

  const columns = [
    {
      key: 'id',
      header: 'Apt ID & Type',
      render: (_, row) => (
        <div>
          <span className="font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400">{row.id}</span>
          <p className="font-semibold text-slate-800 dark:text-slate-100 text-xs mt-0.5">{row.type}</p>
        </div>
      ),
    },
    {
      key: 'patient',
      header: 'Patient Details',
      render: (_, row) => (
        <div>
          <p className="font-bold text-slate-900 dark:text-white text-xs">{row.patientName}</p>
          <p className="text-[11px] text-slate-400">{row.patientPhone}</p>
        </div>
      ),
    },
    {
      key: 'doctor',
      header: 'Doctor & Dept',
      render: (_, row) => (
        <div>
          <p className="font-bold text-slate-800 dark:text-slate-200 text-xs">{row.doctorName}</p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400">{row.department}</p>
        </div>
      ),
    },
    {
      key: 'datetime',
      header: 'Date & Time Slot',
      render: (_, row) => (
        <div className="text-xs">
          <div className="font-semibold text-slate-800 dark:text-slate-200">{formatDate(row.appointmentDate)}</div>
          <div className="text-[11px] text-slate-400">{row.appointmentTime}</div>
        </div>
      ),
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
      header: 'Workflow Actions',
      className: 'text-right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
          {row.status === 'Scheduled' && (
            <button
              onClick={() => updateAppointmentStatus(row.id, 'In-Progress')}
              title="Start Consultation"
              className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs font-semibold flex items-center gap-1"
            >
              <PlayCircle className="w-4 h-4" /> Start
            </button>
          )}

          {row.status === 'In-Progress' && (
            <button
              onClick={() => updateAppointmentStatus(row.id, 'Completed')}
              title="Mark Completed"
              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-semibold flex items-center gap-1"
            >
              <CheckCircle2 className="w-4 h-4" /> Complete
            </button>
          )}

          {row.status !== 'Completed' && row.status !== 'Cancelled' && (
            <button
              onClick={() => setCancelModalApt(row)}
              title="Cancel Appointment"
              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold"
            >
              <XCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Calendar className="w-7 h-7 text-emerald-500" /> Appointment Management & Scheduling
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Book slots, track in-consultation queues, and automatically dispatch EmailJS confirmations
          </p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsBookModalOpen(true)}>
          Book Appointment
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Input
            icon={Search}
            placeholder="Search by patient name, doctor, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Appointment Statuses</option>
          <option value="Scheduled">Scheduled</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </Select>
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredAppointments} emptyMessage="No appointments match your filter" />

      {/* Book Modal */}
      <BookAppointmentModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} />

      {/* Cancel Modal */}
      {cancelModalApt && (
        <Modal
          isOpen={!!cancelModalApt}
          onClose={() => setCancelModalApt(null)}
          title={`Cancel Appointment #${cancelModalApt.id}`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Are you sure you want to cancel {cancelModalApt.patientName}'s appointment with {cancelModalApt.doctorName}? An automated cancellation notice will be emailed via EmailJS.
            </p>
            <Input
              label="Cancellation Reason (Optional)"
              placeholder="e.g. Patient requested reschedule, Doctor unavailable"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setCancelModalApt(null)}>
                Keep Appointment
              </Button>
              <Button variant="danger" onClick={handleCancel}>
                Confirm Cancellation
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

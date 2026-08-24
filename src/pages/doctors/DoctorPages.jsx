import React, { useState, useMemo } from 'react';
import {
  UserCheck,
  Search,
  Plus,
  Star,
  Phone,
  Mail,
  Calendar,
  Clock,
  MapPin,
  Stethoscope,
  Award,
  DollarSign,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal } from '../../components/common/UIComponents';
import { Avatar } from '../../components/common/Avatar';
import { formatCurrency } from '../../utils/formatters';

export const DoctorListPage = () => {
  const { doctors, appointments } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology'];

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSearch =
        searchTerm === '' ||
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.department.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSpec = selectedSpecialty === 'All' || doc.specialization === selectedSpecialty;
      return matchesSearch && matchesSpec;
    });
  }, [doctors, searchTerm, selectedSpecialty]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <UserCheck className="w-7 h-7 text-emerald-500" /> Specialist Physicians & Medical Staff
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse attending physicians, consultation schedules, clinic rooms, and specialty credentials
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Input
            icon={Search}
            placeholder="Search physician by name, department, or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedSpecialty} onChange={(e) => setSelectedSpecialty(e.target.value)}>
          {specialties.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All Medical Specialties' : s}
            </option>
          ))}
        </Select>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredDoctors.map((doc) => {
          const docAppointments = appointments.filter((a) => a.doctorId === doc.id);
          return (
            <div
              key={doc.id}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-4 group"
            >
              <div>
                {/* Doctor Avatar & Top Info */}
                <div className="flex items-start gap-4">
                  <Avatar
                    src={doc.avatar}
                    name={doc.name}
                    size="lg"
                    className="border-2 border-emerald-500/80 group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-normal">({doc.reviewsCount} reviews)</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base truncate mt-0.5">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 truncate">
                      {doc.specialization}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">{doc.department}</p>
                  </div>
                </div>

                {/* Badges & Details */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Clock className="w-3.5 h-3.5" /> Working Hours:
                    </span>
                    <strong className="text-slate-800 dark:text-slate-200">{doc.workingHours}</strong>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5" /> Days:
                    </span>
                    <span className="font-semibold">{doc.availability?.join(', ')}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-3.5 h-3.5" /> Location:
                    </span>
                    <span className="truncate max-w-[140px] text-right">{doc.roomNumber}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 pt-1">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <DollarSign className="w-3.5 h-3.5" /> Consultation Fee:
                    </span>
                    <strong className="text-emerald-600 dark:text-emerald-400 text-sm">
                      {formatCurrency(doc.consultationFee)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => setSelectedDoctor(doc)}
                >
                  View Profile
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <Modal
          isOpen={!!selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          title={`Physician Profile — ${selectedDoctor.name}`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar
                src={selectedDoctor.avatar}
                name={selectedDoctor.name}
                size="xl"
                className="border-2 border-emerald-500 shadow-md"
              />
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">{selectedDoctor.name}</h3>
                <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{selectedDoctor.specialization}</p>
                <p className="text-xs text-slate-400">{selectedDoctor.department}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                  <span>{selectedDoctor.experienceYears} Years Clinical Experience</span>
                  <span>·</span>
                  <span className="font-bold text-emerald-600">{formatCurrency(selectedDoctor.consultationFee)} / visit</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">Clinical Biography</p>
              {selectedDoctor.bio}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Email Address</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{selectedDoctor.email}</p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Clinic Room</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{selectedDoctor.roomNumber}</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="secondary" onClick={() => setSelectedDoctor(null)}>
                Close Profile
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

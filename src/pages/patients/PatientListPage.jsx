import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Plus,
  Filter,
  Eye,
  Edit2,
  Trash2,
  Download,
  Phone,
  Mail,
  MapPin,
  HeartPulse,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Button, Input, Select, Badge, Modal } from '../../components/common/UIComponents';
import { Table, Pagination } from '../../components/common/DataDisplay';
import { Avatar } from '../../components/common/Avatar';
import { PatientFormModal } from './PatientFormModal';
import { getStatusBadgeColor } from '../../utils/formatters';

export const PatientListPage = () => {
  const { patients, addPatient, updatePatient, deletePatient, loading } = useHospital();
  const navigate = useNavigate();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState('All');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [deletingPatient, setDeletingPatient] = useState(null);

  // Filter & Sort Logic
  const filteredPatients = useMemo(() => {
    return patients
      .filter((p) => {
        const matchesSearch =
          searchTerm === '' ||
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.phone.includes(searchTerm) ||
          p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.address.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesGender = selectedGender === 'All' || p.gender === selectedGender;
        const matchesBlood = selectedBloodGroup === 'All' || p.bloodGroup === selectedBloodGroup;

        return matchesSearch && matchesGender && matchesBlood;
      })
      .sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];
        if (typeof valA === 'string') {
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return sortOrder === 'asc' ? valA - valB : valB - valA;
      });
  }, [patients, searchTerm, selectedGender, selectedBloodGroup, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredPatients.length / pageSize) || 1;
  const paginatedPatients = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPatients.slice(start, start + pageSize);
  }, [filteredPatients, currentPage, pageSize]);

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
  };

  const handleCreatePatient = async (patientData) => {
    await addPatient(patientData);
  };

  const handleUpdatePatient = async (patientData) => {
    if (editingPatient) {
      await updatePatient(editingPatient.id, patientData);
      setEditingPatient(null);
    }
  };

  const confirmDelete = async () => {
    if (deletingPatient) {
      await deletePatient(deletingPatient.id);
      setDeletingPatient(null);
    }
  };

  // Export Patients to CSV
  const handleExportCSV = () => {
    const headers = ['ID,Name,Age,Gender,Blood Group,Phone,Email,Address,Insurance,Status'];
    const rows = filteredPatients.map((p) =>
      `"${p.id}","${p.name}","${p.age}","${p.gender}","${p.bloodGroup}","${p.phone}","${p.email}","${p.address}","${p.insurance?.provider || 'N/A'}","${p.status}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `medpulse_patients_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    {
      key: 'patient',
      header: 'Patient Info',
      sortable: true,
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Avatar
            src={row.avatar}
            name={row.name}
            size="md"
          />
          <div>
            <div className="font-bold text-slate-900 dark:text-white text-sm hover:text-emerald-500 cursor-pointer" onClick={() => navigate(`/patients/${row.id}`)}>
              {row.name}
            </div>
            <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{row.id}</span>
              <span>•</span>
              <span>{row.gender}, {row.age} yrs</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'bloodGroup',
      header: 'Blood Group',
      sortable: true,
      render: (val) => (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50">
          <HeartPulse className="w-3 h-3 text-rose-500" /> {val}
        </span>
      ),
    },
    {
      key: 'contact',
      header: 'Contact Details',
      render: (_, row) => (
        <div className="text-xs space-y-0.5">
          <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
            <Phone className="w-3 h-3 text-slate-400" /> {row.phone}
          </div>
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Mail className="w-3 h-3 text-slate-400" /> {row.email}
          </div>
        </div>
      ),
    },
    {
      key: 'address',
      header: 'Address / Location',
      render: (val) => (
        <div className="text-xs text-slate-600 dark:text-slate-300 max-w-xs truncate flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span className="truncate">{val}</span>
        </div>
      ),
    },
    {
      key: 'insurance',
      header: 'Insurance',
      render: (_, row) => (
        <div className="text-xs">
          <span className="font-semibold text-slate-800 dark:text-slate-200">{row.insurance?.provider || 'Self Pay'}</span>
          <p className="text-[10px] text-slate-400">{row.insurance?.policyNumber || 'No Policy'}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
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
          <button
            onClick={() => navigate(`/patients/${row.id}`)}
            title="View 360° Profile"
            className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => setEditingPatient(row)}
            title="Edit Patient"
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeletingPatient(row)}
            title="Delete Patient"
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-7 h-7 text-emerald-500" /> Patient Registry & Records
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete CRUD operations, clinical demographics, insurance and medical history management
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={Download} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
            Register Patient
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <div className="sm:col-span-2">
          <Input
            icon={Search}
            placeholder="Search by name, patient ID, phone, email or address..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <Select
          value={selectedGender}
          onChange={(e) => {
            setSelectedGender(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </Select>

        <Select
          value={selectedBloodGroup}
          onChange={(e) => {
            setSelectedBloodGroup(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">All Blood Groups</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </Select>
      </div>

      {/* Patient Table */}
      <Table
        columns={columns}
        data={paginatedPatients}
        loading={loading}
        onSort={handleSort}
        sortBy={sortBy}
        sortOrder={sortOrder}
        emptyMessage="No patients match your search criteria"
        onRowClick={(row) => navigate(`/patients/${row.id}`)}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredPatients.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
      />

      {/* Register New Patient Modal */}
      <PatientFormModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmitPatient={handleCreatePatient}
      />

      {/* Edit Patient Modal */}
      <PatientFormModal
        isOpen={!!editingPatient}
        onClose={() => setEditingPatient(null)}
        initialData={editingPatient}
        onSubmitPatient={handleUpdatePatient}
      />

      {/* Delete Confirmation Modal */}
      {deletingPatient && (
        <Modal
          isOpen={!!deletingPatient}
          onClose={() => setDeletingPatient(null)}
          title="Confirm Patient Record Deletion"
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">
                Delete {deletingPatient.name} ({deletingPatient.id})?
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Are you sure you want to remove this patient record? This action will permanently purge the clinical profile.
              </p>
            </div>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="secondary" onClick={() => setDeletingPatient(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Yes, Delete Record
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

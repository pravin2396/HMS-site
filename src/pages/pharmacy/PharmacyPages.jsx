import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Pill,
  Plus,
  Search,
  AlertTriangle,
  Package,
  MinusCircle,
  Calendar,
  Factory,
  Tag,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal, Badge } from '../../components/common/UIComponents';
import { Table } from '../../components/common/DataDisplay';
import { medicineSchema } from '../../utils/validators';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const AddMedicineModal = ({ isOpen, onClose }) => {
  const { addMedicine } = useHospital();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(medicineSchema),
    defaultValues: {
      name: '',
      genericName: '',
      category: 'Antibiotics',
      dosageForm: 'Tablet',
      strength: '500mg',
      manufacturer: 'Pfizer Labs',
      batchNumber: `BTH-${Math.floor(1000 + Math.random() * 9000)}`,
      stockQuantity: 250,
      minThreshold: 50,
      unitPrice: 1.25,
      expiryDate: '2027-12-31',
    },
  });

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      stockQuantity: Number(data.stockQuantity),
      minThreshold: Number(data.minThreshold),
      unitPrice: Number(data.unitPrice),
      prescriptionRequired: true,
    };
    await addMedicine(payload);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Pharmaceutical to Inventory" maxWidth="max-w-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Brand Name *"
            placeholder="e.g. Lipitor, Augmentin"
            {...register('name')}
            error={errors.name?.message}
          />
          <Input
            label="Generic Molecule *"
            placeholder="e.g. Atorvastatin"
            {...register('genericName')}
            error={errors.genericName?.message}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select label="Category *" {...register('category')} error={errors.category?.message}>
            <option value="Cardiovascular">Cardiovascular</option>
            <option value="Antibiotics">Antibiotics</option>
            <option value="Analgesics">Analgesics</option>
            <option value="Neurological">Neurological</option>
            <option value="Respiratory">Respiratory</option>
            <option value="Endocrine">Endocrine</option>
          </Select>

          <Select label="Dosage Form *" {...register('dosageForm')} error={errors.dosageForm?.message}>
            <option value="Tablet">Tablet</option>
            <option value="Capsule">Capsule</option>
            <option value="Syrup / Liquid">Syrup / Liquid</option>
            <option value="Injection">Injection</option>
            <option value="Ointment">Ointment</option>
          </Select>

          <Input
            label="Strength *"
            placeholder="e.g. 500mg, 10ml"
            {...register('strength')}
            error={errors.strength?.message}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Manufacturer *"
            placeholder="e.g. Novartis, GSK"
            {...register('manufacturer')}
            error={errors.manufacturer?.message}
          />
          <Input
            label="Batch Number *"
            placeholder="e.g. BTH-8821"
            {...register('batchNumber')}
            error={errors.batchNumber?.message}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Input
            label="Stock Quantity *"
            type="number"
            {...register('stockQuantity')}
            error={errors.stockQuantity?.message}
          />
          <Input
            label="Low Threshold *"
            type="number"
            {...register('minThreshold')}
            error={errors.minThreshold?.message}
          />
          <Input
            label="Unit Price ($) *"
            type="number"
            step="0.01"
            {...register('unitPrice')}
            error={errors.unitPrice?.message}
          />
        </div>

        <Input
          label="Expiry Date *"
          type="date"
          {...register('expiryDate')}
          error={errors.expiryDate?.message}
        />

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting}>
            Add Medicine
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const PharmacyInventoryPage = () => {
  const { pharmacy, dispenseMedicine } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [dispenseMed, setDispenseMed] = useState(null);
  const [dispenseQty, setDispenseQty] = useState(1);

  const categories = ['All', 'Cardiovascular', 'Antibiotics', 'Neurological', 'Analgesics', 'Lipid-Lowering'];

  const filtered = useMemo(() => {
    return pharmacy.filter((m) => {
      const matchesSearch =
        searchTerm === '' ||
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.batchNumber.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat = categoryFilter === 'All' || m.category.toLowerCase().includes(categoryFilter.toLowerCase());
      return matchesSearch && matchesCat;
    });
  }, [pharmacy, searchTerm, categoryFilter]);

  const handleDispense = async () => {
    if (dispenseMed && dispenseQty > 0) {
      await dispenseMedicine(dispenseMed.id, Number(dispenseQty));
      setDispenseMed(null);
      setDispenseQty(1);
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Drug Name & Strength',
      render: (_, row) => (
        <div>
          <p className="font-bold text-slate-900 dark:text-white text-xs">{row.name}</p>
          <p className="text-[11px] text-slate-400 font-mono">
            {row.genericName} · {row.strength} ({row.dosageForm})
          </p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Therapeutic Category',
      render: (val) => <span className="text-xs text-slate-600 dark:text-slate-300">{val}</span>,
    },
    {
      key: 'batchNumber',
      header: 'Batch & Expiry',
      render: (_, row) => (
        <div className="text-xs">
          <span className="font-mono text-slate-700 dark:text-slate-300 font-semibold">{row.batchNumber}</span>
          <p className="text-[10px] text-slate-400">Exp: {formatDate(row.expiryDate)}</p>
        </div>
      ),
    },
    {
      key: 'stockQuantity',
      header: 'Current Stock',
      render: (val, row) => (
        <div className="text-xs">
          <strong className={`font-black ${val < row.minThreshold ? 'text-rose-600' : 'text-slate-800 dark:text-slate-200'}`}>
            {val} units
          </strong>
          <p className="text-[10px] text-slate-400">Min: {row.minThreshold}</p>
        </div>
      ),
    },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      render: (val) => <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(val)}</span>,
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
          <Button
            variant="outline"
            size="xs"
            icon={MinusCircle}
            onClick={() => setDispenseMed(row)}
            disabled={row.stockQuantity === 0}
          >
            Dispense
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
            <Pill className="w-7 h-7 text-emerald-500" /> Pharmacy & Drug Inventory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time stock monitoring, batch expirations, reorder thresholds, and prescription dispensation
          </p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsAddOpen(true)}>
          Add New Pharmaceutical
        </Button>
      </div>

      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Input
            icon={Search}
            placeholder="Search by drug name, generic molecule, or batch number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All Drug Categories' : c}
            </option>
          ))}
        </Select>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No medications found" />

      <AddMedicineModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

      {/* Dispense Modal */}
      {dispenseMed && (
        <Modal
          isOpen={!!dispenseMed}
          onClose={() => setDispenseMed(null)}
          title={`Dispense Medication — ${dispenseMed.name}`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl text-xs space-y-1">
              <p className="font-bold text-slate-900 dark:text-white">{dispenseMed.name} ({dispenseMed.strength})</p>
              <p className="text-slate-400">Available Stock: <strong>{dispenseMed.stockQuantity} units</strong></p>
              <p className="text-emerald-600 font-semibold">Unit Price: {formatCurrency(dispenseMed.unitPrice)}</p>
            </div>

            <Input
              label="Quantity to Dispense *"
              type="number"
              min="1"
              max={dispenseMed.stockQuantity}
              value={dispenseQty}
              onChange={(e) => setDispenseQty(e.target.value)}
            />

            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-xs flex justify-between">
              <span>Total Cost:</span>
              <strong className="text-emerald-600">{formatCurrency(dispenseMed.unitPrice * dispenseQty)}</strong>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setDispenseMed(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleDispense}>
                Confirm Dispensation
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

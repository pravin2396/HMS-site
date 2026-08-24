import React, { useState, useMemo } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Receipt,
  Plus,
  Search,
  DollarSign,
  Printer,
  CreditCard,
  CheckCircle2,
  Trash2,
  Eye,
  Shield,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { Card, Button, Input, Select, Modal, Badge } from '../../components/common/UIComponents';
import { Table } from '../../components/common/DataDisplay';
import { invoiceSchema } from '../../utils/validators';
import { formatCurrency, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const CreateInvoiceModal = ({ isOpen, onClose }) => {
  const { patients, createInvoice } = useHospital();

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(invoiceSchema),
    defaultValues: {
      patientId: '',
      items: [
        { description: 'Specialist Physician Consultation', quantity: 1, unitPrice: 150 },
      ],
      insuranceCovered: 120,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const watchedItems = watch('items') || [];
  const watchedInsurance = Number(watch('insuranceCovered') || 0);

  const subtotal = watchedItems.reduce((acc, curr) => {
    const qty = Number(curr.quantity || 0);
    const price = Number(curr.unitPrice || 0);
    return acc + qty * price;
  }, 0);

  const patientDue = Math.max(0, subtotal - watchedInsurance);

  const onSubmit = async (data) => {
    const patient = patients.find((p) => p.id === data.patientId);

    const calculatedItems = data.items.map((i) => ({
      ...i,
      quantity: Number(i.quantity),
      unitPrice: Number(i.unitPrice),
      total: Number(i.quantity) * Number(i.unitPrice),
    }));

    const payload = {
      patientId: data.patientId,
      patientName: patient?.name || 'Patient',
      patientEmail: patient?.email || 'patient@example.com',
      invoiceDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().split('T')[0],
      items: calculatedItems,
      subtotal,
      insuranceCovered: Number(data.insuranceCovered || 0),
      tax: 0,
      patientAmountDue: patientDue,
      status: 'Pending',
    };

    await createInvoice(payload);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generate Patient Billing Invoice" maxWidth="max-w-2xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select label="Select Patient *" {...register('patientId')} error={errors.patientId?.message}>
          <option value="">-- Choose Patient --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.id} · {p.insurance?.provider || 'Self Pay'})
            </option>
          ))}
        </Select>

        {/* Dynamic Item Rows */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Itemized Clinical Services & Medicines *
            </label>
            <button
              type="button"
              onClick={() => append({ description: '', quantity: 1, unitPrice: 50 })}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Service Line
            </button>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto">
            {fields.map((field, idx) => (
              <div key={field.id} className="grid grid-cols-12 gap-2 items-start p-2 rounded-xl bg-slate-50 dark:bg-slate-850">
                <div className="col-span-6">
                  <Input
                    placeholder="Description (e.g. ECG, Lab CMP)"
                    {...register(`items.${idx}.description`)}
                    error={errors.items?.[idx]?.description?.message}
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    placeholder="Qty"
                    {...register(`items.${idx}.quantity`)}
                    error={errors.items?.[idx]?.quantity?.message}
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    placeholder="Unit ($)"
                    {...register(`items.${idx}.unitPrice`)}
                    error={errors.items?.[idx]?.unitPrice?.message}
                  />
                </div>
                <div className="col-span-1 flex justify-center pt-2">
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(idx)}
                      className="p-1 text-slate-400 hover:text-rose-500 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <Input
            label="Insurance Covered Amount ($)"
            type="number"
            {...register('insuranceCovered')}
          />
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-right">
            <p className="text-[10px] uppercase font-bold text-slate-400">Total Patient Due</p>
            <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(patientDue)}</p>
            <p className="text-[10px] text-slate-500">Gross: {formatCurrency(subtotal)}</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isSubmitting}>
            Create Invoice & Notify Patient
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const BillingListPage = () => {
  const { invoices, payInvoice } = useHospital();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      const matchesSearch =
        searchTerm === '' ||
        inv.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchTerm, statusFilter]);

  const columns = [
    {
      key: 'id',
      header: 'Invoice #',
      render: (val) => <span className="font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400">{val}</span>,
    },
    {
      key: 'patientName',
      header: 'Patient Name',
      render: (val) => <span className="font-bold text-slate-900 dark:text-white text-xs">{val}</span>,
    },
    {
      key: 'invoiceDate',
      header: 'Invoice Date',
      render: (val) => <span className="text-xs text-slate-400">{formatDate(val)}</span>,
    },
    {
      key: 'subtotal',
      header: 'Gross Total',
      render: (val) => <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">{formatCurrency(val)}</span>,
    },
    {
      key: 'patientAmountDue',
      header: 'Patient Due',
      render: (val, row) => (
        <div>
          <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">{formatCurrency(val)}</span>
          <p className="text-[10px] text-slate-400">Ins: {formatCurrency(row.insuranceCovered)}</p>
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
      header: 'Actions',
      className: 'text-right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
          {row.status === 'Pending' && (
            <Button
              variant="primary"
              size="xs"
              icon={CreditCard}
              onClick={() => payInvoice(row.id, 'Credit Card (POS)')}
            >
              Collect
            </Button>
          )}
          <Button
            variant="outline"
            size="xs"
            icon={Eye}
            onClick={() => setSelectedInvoice(row)}
          >
            Invoice Sheet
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
            <Receipt className="w-7 h-7 text-emerald-500" /> Billing, Invoices & Co-Pays
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Generate itemized treatment bills, manage insurance claims, settle payments, and auto-dispatch EmailJS receipts
          </p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsCreateOpen(true)}>
          Create Invoice
        </Button>
      </div>

      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <Input
            icon={Search}
            placeholder="Search by invoice number or patient name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Invoices</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending Payment</option>
        </Select>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No billing records found" />

      <CreateInvoiceModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

      {/* Printable Invoice Sheet */}
      {selectedInvoice && (
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Hospital Invoice — ${selectedInvoice.id}`}
          maxWidth="max-w-2xl"
        >
          <div className="printable-area space-y-6 bg-white dark:bg-slate-900 p-4">
            <div className="flex justify-between items-start border-b-2 border-emerald-500 pb-4">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">BIOCORE HEALTH SYSTEM</h3>
                <p className="text-xs text-slate-500">Official Clinical Billing & Insurance Invoice</p>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-black text-emerald-600">{selectedInvoice.id}</span>
                <p className="text-xs text-slate-400">Issued: {formatDate(selectedInvoice.invoiceDate)}</p>
                <span className={`inline-block mt-1 px-2.5 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeColor(selectedInvoice.status)}`}>
                  {selectedInvoice.status}
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl text-xs flex justify-between">
              <div>
                <span className="text-slate-400">Billed To:</span>
                <p className="font-bold text-slate-900 dark:text-white text-sm">{selectedInvoice.patientName}</p>
                <p className="text-slate-400">{selectedInvoice.patientEmail}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400">Payment Status:</span>
                <p className="font-bold text-emerald-600">{selectedInvoice.status === 'Paid' ? 'Paid in Full' : 'Due Upon Receipt'}</p>
                {selectedInvoice.paymentMethod && <p className="text-[11px] text-slate-500">Method: {selectedInvoice.paymentMethod}</p>}
              </div>
            </div>

            {/* Line Items */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-850 uppercase font-semibold text-slate-500">
                  <tr>
                    <th className="p-3">Service Description</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Unit Price</th>
                    <th className="p-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {selectedInvoice.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{item.description}</td>
                      <td className="p-3 text-center text-slate-500">{item.quantity}</td>
                      <td className="p-3 text-right text-slate-500">{formatCurrency(item.unitPrice)}</td>
                      <td className="p-3 text-right font-bold text-slate-800 dark:text-slate-200">{formatCurrency(item.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Financial Summary */}
            <div className="flex justify-end text-xs">
              <div className="w-64 space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Gross Subtotal:</span>
                  <span>{formatCurrency(selectedInvoice.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Insurance Covered:</span>
                  <span className="text-emerald-600">-{formatCurrency(selectedInvoice.insuranceCovered)}</span>
                </div>
                <div className="flex justify-between font-black text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Patient Due:</span>
                  <span className="text-emerald-600">{formatCurrency(selectedInvoice.patientAmountDue)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 no-print">
              <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
                Print Invoice
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelectedInvoice(null)}>
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

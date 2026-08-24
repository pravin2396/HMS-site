import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateStr, format = 'MMM DD, YYYY') => {
  if (!dateStr) return 'N/A';
  return dayjs(dateStr).format(format);
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return 'N/A';
  return dayjs(dateStr).format('MMM DD, YYYY · hh:mm A');
};

export const fromNow = (dateStr) => {
  if (!dateStr) return '';
  return dayjs(dateStr).fromNow();
};

export const getStatusBadgeColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'completed':
    case 'paid':
    case 'in-stock':
    case 'confirmed':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
    case 'scheduled':
    case 'in-treatment':
    case 'processing':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800/60';
    case 'in-progress':
    case 'low-stock':
    case 'borderline':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
    case 'pending':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 border-orange-200 dark:border-orange-800/60';
    case 'critical':
    case 'cancelled':
    case 'out-of-stock':
    case 'elevated':
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
    default:
      return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  }
};

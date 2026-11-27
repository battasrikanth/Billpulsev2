export const CATEGORIES = [
  { id: 'Mobile Recharge', label: 'Mobile Recharge', color: 'from-blue-500 to-indigo-500', iconBg: 'bg-blue-500/20 text-blue-500 dark:text-blue-400' },
  { id: 'Electricity', label: 'Electricity', color: 'from-amber-400 to-orange-500', iconBg: 'bg-amber-500/20 text-amber-500 dark:text-amber-400' },
  { id: 'Broadband', label: 'Broadband', color: 'from-emerald-400 to-teal-500', iconBg: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
  { id: 'Subscriptions', label: 'Subscriptions', color: 'from-fuchsia-500 to-purple-600', iconBg: 'bg-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400' },
  { id: 'Rent / Gas', label: 'Rent / Gas', color: 'from-sky-400 to-blue-600', iconBg: 'bg-sky-500/20 text-sky-600 dark:text-sky-400' },
  { id: 'Custom', label: 'Custom', color: 'from-slate-400 to-slate-600', iconBg: 'bg-slate-500/20 text-slate-600 dark:text-slate-300' },
];

export function getCategoryStyle(catName) {
  const match = CATEGORIES.find((c) => c.id.toLowerCase() === (catName || '').toLowerCase());
  return match || CATEGORIES[5];
}


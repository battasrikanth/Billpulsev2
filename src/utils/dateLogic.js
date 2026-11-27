export function parseLocalDate(dateStr) {
  if (!dateStr) return new Date();
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

export function formatLocalDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const d = parseLocalDate(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getTodayStr() {
  return formatLocalDate(new Date());
}

export function calculateNextDueDate(baseDateStr, cycleValue, cycleUnit) {
  const date = parseLocalDate(baseDateStr);
  const val = parseInt(cycleValue, 10) || 1;
  if (cycleUnit === 'days') {
    date.setDate(date.getDate() + val);
  } else if (cycleUnit === 'months') {
    date.setMonth(date.getMonth() + val);
  } else if (cycleUnit === 'years') {
    date.setFullYear(date.getFullYear() + val);
  }
  return formatLocalDate(date);
}

export function getDaysDiff(dueDateStr, compareDateStr = getTodayStr()) {
  const due = parseLocalDate(dueDateStr);
  const cmp = parseLocalDate(compareDateStr);
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((due - cmp) / msPerDay);
}

export function getBillStatus(dueDateStr) {
  const diff = getDaysDiff(dueDateStr);
  if (diff > 1) return { code: 'upcoming', label: `In ${diff} days`, shortLabel: `Due in ${diff} Days`, color: 'emerald', isPending: false, diff };
  if (diff === 1) return { code: 'soon', label: 'In 1 day', shortLabel: 'Due Tomorrow', color: 'sky', isPending: false, diff };
  if (diff === 0) return { code: 'due', label: 'Due Today', shortLabel: 'Due Today', color: 'amber', isPending: true, diff };
  if (diff === -1) return { code: 'grace', label: 'Due Yesterday (+1d Grace)', shortLabel: '+1d Grace', color: 'orange', isPending: true, diff };
  return { code: 'overdue', label: `Overdue by ${Math.abs(diff)}d`, shortLabel: `Overdue ${Math.abs(diff)}d`, color: 'rose', isPending: true, diff };
}

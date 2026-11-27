import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Pencil, Calendar, RotateCcw, IndianRupee, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon';
import { getBillStatus, formatDisplayDate } from '../utils/dateLogic';

export default function BillDetailsScreen({
  bill,
  history,
  onBack,
  onEdit,
  onDelete,
  onOpenPayModal,
  onViewAllHistory
}) {
  if (!bill) return null;
  const status = getBillStatus(bill.nextDueDate);
  const billHistory = history.filter((h) => h.billId === bill.id);

  return (
    <div className="space-y-4">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-9 h-9 rounded-2xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <ArrowLeft size={18} />
        </motion.button>
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">Bill Details</h1>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(bill)}
            className="w-9 h-9 rounded-2xl glass-card flex items-center justify-center text-indigo-600 dark:text-indigo-300"
            title="Edit Bill"
          >
            <Pencil size={16} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(bill.id)}
            className="w-9 h-9 rounded-2xl glass-card flex items-center justify-center text-rose-500"
            title="Delete Bill"
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
      </header>

      {/* Main Summary Card */}
      <div className="glass-card rounded-[28px] p-4 flex items-center gap-3.5">
        <CategoryIcon category={bill.category} size={24} className="w-14 h-14 rounded-full" />
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white truncate">{bill.title}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {bill.category} {bill.description ? `• ${bill.description}` : ''}
          </p>
        </div>
      </div>

      {/* Metadata Card */}
      <div className="glass-card rounded-[26px] divide-y divide-slate-200/60 dark:divide-white/10">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-indigo-500" />
            <div>
              <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Next Due</div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {formatDisplayDate(bill.nextDueDate)}
              </div>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30">
            {status.label}
          </span>
        </div>

        <div className="px-4 py-3 flex items-center justify-between text-xs">
          <span className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 font-medium">
            <RotateCcw size={15} className="text-indigo-400" /> Cycle
          </span>
          <span className="font-bold text-slate-900 dark:text-white capitalize">
            {bill.cycleValue} {bill.cycleUnit}
          </span>
        </div>

        <div className="px-4 py-3 flex items-center justify-between text-xs">
          <span className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 font-medium">
            <IndianRupee size={15} className="text-emerald-500" /> Amount
          </span>
          <span className="font-extrabold text-slate-900 dark:text-white">
            {bill.amount > 0 ? `₹ ${bill.amount}` : 'Not set'}
          </span>
        </div>
      </div>

      {/* Payment History Inline */}
      <div className="glass-card rounded-[26px] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Payment History</h3>
          <button
            onClick={() => onViewAllHistory(bill)}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-300"
          >
            View All →
          </button>
        </div>

        {billHistory.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">No past payments logged for this bill yet.</p>
        ) : (
          <div className="space-y-2.5">
            {billHistory.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    item.onTime ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {item.onTime ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                </div>
                <div className="text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">{formatDisplayDate(item.paidDate)}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.amount > 0 ? `₹ ${item.amount} • ` : ''}
                    <span className={item.onTime ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-amber-500 font-semibold'}>
                      {item.onTime ? 'On Time' : 'Late'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rolling Cycle Notice */}
      <div className="glass-card rounded-2xl p-3.5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-500 dark:text-indigo-300 flex items-center justify-center shrink-0">
          <RotateCcw size={18} />
        </div>
        <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
          <strong className="text-xs text-slate-900 dark:text-white block">Rolling Cycle</strong>
          Next due date will be calculated from your payment date.
        </div>
      </div>

      {/* Primary Action: Pay Bill */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onOpenPayModal(bill)}
        className="w-full tactile-btn py-3.5 rounded-2xl font-bold text-sm text-white"
      >
        Pay Bill
      </motion.button>
    </div>
  );
}

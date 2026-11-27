import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon';
import { formatDisplayDate } from '../utils/dateLogic';

export default function PaymentHistoryScreen({ bill, history, onBack }) {
  const items = bill ? history.filter((h) => h.billId === bill.id) : history;

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between pt-1">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-9 h-9 rounded-2xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <ArrowLeft size={18} />
        </motion.button>
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">Payment History</h1>
        <div className="w-9" />
      </header>

      {bill && (
        <div className="glass-card rounded-[24px] p-3.5 flex items-center gap-3">
          <CategoryIcon category={bill.category} size={20} className="w-11 h-11 rounded-full" />
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">{bill.title}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {bill.category} • {bill.cycleValue} {bill.cycleUnit}
            </div>
          </div>
        </div>
      )}

      <div className="glass-card rounded-[28px] p-5">
        {items.length === 0 ? (
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-6">
            No payment records yet.
          </p>
        ) : (
          <div className="relative pl-7 space-y-5 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500/35">
            {items.map((entry) => (
              <div key={entry.id} className="relative">
                <div
                  className={`absolute -left-7 top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-white shadow ${
                    entry.onTime ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                >
                  {entry.onTime ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {formatDisplayDate(entry.paidDate)}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {!bill && <span className="font-semibold text-slate-700 dark:text-slate-200">{entry.title} • </span>}
                    {entry.amount > 0 ? `₹${entry.amount} • ` : ''}
                    <span className={entry.onTime ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-amber-500 font-semibold'}>
                      {entry.onTime ? 'On Time' : 'Late'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

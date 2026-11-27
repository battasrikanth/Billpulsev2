import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Search } from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon';
import { getBillStatus } from '../utils/dateLogic';

export default function AllBillsScreen({ bills, onBack, onSelectBill }) {
  const [query, setQuery] = useState('');

  const filtered = [...bills]
    .sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate))
    .filter((b) =>
      `${b.title} ${b.category} ${b.description}`.toLowerCase().includes(query.toLowerCase())
    );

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
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">All Bills</h1>
        <div className="w-9" />
      </header>

      {/* Search bar */}
      <div className="soft-pill rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
        <Search size={16} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search bills by name or category..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
        />
      </div>

      {/* Bills List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="glass-card rounded-3xl p-8 text-center text-xs text-slate-500 dark:text-slate-400">
            No matching bills found.
          </div>
        ) : (
          filtered.map((bill) => {
            const status = getBillStatus(bill.nextDueDate);
            const statusTextColor = status.isPending
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-emerald-600 dark:text-emerald-400';

            return (
              <motion.button
                key={bill.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectBill(bill)}
                className="w-full glass-card rounded-2xl p-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CategoryIcon category={bill.category} size={18} />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{bill.title}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {bill.description || `${bill.cycleValue} ${bill.cycleUnit}`}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 space-y-1">
                  <div className={`text-[11px] font-bold ${statusTextColor}`}>{status.shortLabel}</div>
                  {bill.amount > 0 && (
                    <span className="inline-block soft-pill px-2.5 py-0.5 rounded-full text-xs font-extrabold text-slate-900 dark:text-white">
                      ₹{bill.amount.toLocaleString()}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })
        )}
      </div>
    </div>
  );
}


import React from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  CheckCircle2,
  AlarmClock,
  ChevronRight,
  Lightbulb,
  Calendar,
  Zap
} from 'lucide-react';
import CircularGauge from '../components/CircularGauge';
import CategoryIcon from '../components/CategoryIcon';
import { getBillStatus, formatDisplayDate } from '../utils/dateLogic';

export default function HomeScreen({
  bills,
  history,
  onOpenSettings,
  onSelectBill,
  onOpenAllBills,
  onQuickPay,
  onSnooze
}) {
  const sortedBills = [...bills].sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
  const spotlightBill = sortedBills[0];
  const totalCompleted = history.length;
  const onTimeCount = history.filter((h) => h.onTime).length;
  const onTimeRate = totalCompleted > 0 ? Math.round((onTimeCount / totalCompleted) * 100) : 100;

  return (
    <div className="space-y-4">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg relative">
            <Calendar size={22} />
            <Zap size={12} className="absolute -bottom-0.5 -right-0.5 text-amber-300 fill-amber-300" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              BillPulse
            </h1>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">
              Track • Remind • Pay
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onOpenSettings}
          className="w-10 h-10 rounded-2xl glass-card flex items-center justify-center text-slate-700 dark:text-slate-200"
          title="Settings"
        >
          <Settings size={19} />
        </motion.button>
      </header>

      {/* Hero On-Time Rate Card */}
      <div className="glass-card rounded-[28px] p-4 space-y-3.5">
        <div className="flex items-center gap-4">
          <CircularGauge percentage={onTimeRate} size={78} strokeWidth={7} />
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">On-Time Rate</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
              On time or within +1 day grace
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="soft-pill rounded-2xl px-3.5 py-2.5 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Total Bills</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">{bills.length}</div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center">
              <Calendar size={16} />
            </div>
          </div>

          <div className="soft-pill rounded-2xl px-3.5 py-2.5 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Paid On Time</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">{onTimeCount}</div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Due Spotlight Card */}
      {spotlightBill && (() => {
        const status = getBillStatus(spotlightBill.nextDueDate);
        return (
          <motion.div
            whileTap={{ scale: 0.99 }}
            className="glass-card rounded-[28px] p-4 space-y-3.5 relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3" onClick={() => onSelectBill(spotlightBill)}>
              <div className="space-y-1 min-w-0">
                <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300 flex items-center gap-1.5">
                  <AlarmClock size={13} /> Upcoming Due
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white truncate">
                  {spotlightBill.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {spotlightBill.cycleValue} {spotlightBill.cycleUnit} • {spotlightBill.description || spotlightBill.category}
                </p>
              </div>
              <CategoryIcon category={spotlightBill.category} size={22} className="w-12 h-12 rounded-2xl" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-indigo-500/20 to-purple-500/25 text-indigo-700 dark:text-indigo-200 border border-indigo-400/30">
              <Calendar size={12} />
              {status.shortLabel}, {formatDisplayDate(spotlightBill.nextDueDate)}
            </div>

            <div className="grid grid-cols-5 gap-2.5 pt-0.5">
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => onQuickPay(spotlightBill)}
                className="col-span-3 tactile-btn py-2.5 rounded-2xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={15} /> Payment Done
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => onSnooze(spotlightBill)}
                className="col-span-2 tactile-btn-soft py-2.5 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5"
              >
                <AlarmClock size={14} /> Snooze
              </motion.button>
            </div>
          </motion.div>
        );
      })()}

      {/* Your Recurring Bills List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Your Recurring Bills</h3>
          <button
            onClick={onOpenAllBills}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-300 flex items-center gap-0.5"
          >
            View All →
          </button>
        </div>

        <div className="glass-card rounded-[26px] divide-y divide-slate-200/60 dark:divide-white/10 overflow-hidden">
          {sortedBills.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              No bills added yet. Tap <strong>Add</strong> below to create your first bill!
            </div>
          ) : (
            sortedBills.slice(0, 4).map((bill) => (
              <motion.button
                key={bill.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectBill(bill)}
                className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/30 dark:hover:bg-white/5 transition-colors"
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
                <div className="flex items-center gap-1.5 shrink-0 text-right">
                  <div>
                    <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Next Due</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {formatDisplayDate(bill.nextDueDate)}
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-slate-400" />
                </div>
              </motion.button>
            ))
          )}
        </div>
      </div>

      {/* Rolling Cycle Reset Info Tip */}
      <div className="glass-card rounded-2xl p-3.5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-500 flex items-center justify-center shrink-0">
          <Lightbulb size={18} />
        </div>
        <div className="text-[11px] leading-snug text-slate-600 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white block text-xs">Rolling Cycle Reset</strong>
          Next due date is calculated automatically from the date you mark payment done.
        </div>
      </div>
    </div>
  );
}

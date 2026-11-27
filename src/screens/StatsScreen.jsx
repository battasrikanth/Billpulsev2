import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Hourglass } from 'lucide-react';
import CircularGauge from '../components/CircularGauge';
import { parseLocalDate } from '../utils/dateLogic';

export default function StatsScreen({ history }) {
  const [range, setRange] = useState('month'); // 'month' | '3months' | 'all'

  const now = new Date();
  const filtered = history.filter((item) => {
    if (range === 'all') return true;
    const d = parseLocalDate(item.paidDate);
    const diffDays = (now - d) / (1000 * 60 * 60 * 24);
    if (range === 'month') return diffDays <= 31;
    return diffDays <= 93;
  });

  const total = filtered.length;
  const onTime = filtered.filter((h) => h.onTime).length;
  const late = total - onTime;
  const graceUsed = filtered.filter((h) => h.usedGrace).length;
  const rate = total > 0 ? Math.round((onTime / total) * 100) : 100;
  const gracePct = total > 0 ? ((graceUsed / total) * 100).toFixed(1) : '0.0';

  // Last 3 months bar chart data
  const months = [];
  for (let i = 2; i >= 0; i--) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = dt.toLocaleDateString('en-US', { month: 'short' });
    const monthItems = history.filter((h) => {
      const hd = parseLocalDate(h.paidDate);
      return hd.getMonth() === dt.getMonth() && hd.getFullYear() === dt.getFullYear();
    });
    months.push({
      label,
      onTime: monthItems.filter((m) => m.onTime).length,
      late: monthItems.filter((m) => !m.onTime).length
    });
  }
  const maxBar = Math.max(...months.map((m) => m.onTime + m.late), 1);

  return (
    <div className="space-y-4">
      <header className="pt-1 text-center">
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">Statistics</h1>
      </header>

      {/* Segmented Filter */}
      <div className="soft-pill p-1 rounded-2xl grid grid-cols-3 gap-1">
        {[
          { id: 'month', label: 'This Month' },
          { id: '3months', label: 'Last 3 Months' },
          { id: 'all', label: 'All Time' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setRange(tab.id)}
            className={`py-2 rounded-xl text-[11px] font-bold transition-all ${
              range === tab.id ? 'tactile-btn text-white' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Big Circular Ring */}
      <div className="glass-card rounded-[28px] p-5 flex flex-col items-center space-y-2">
        <CircularGauge percentage={rate} size={136} strokeWidth={11} subLabel="On-Time Rate" />
        <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
          {onTime} of {total} payments
        </p>
      </div>

      {/* On Time vs Late Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">On Time</div>
            <div className="text-xl font-extrabold text-slate-900 dark:text-white">{onTime}</div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">Late</div>
            <div className="text-xl font-extrabold text-slate-900 dark:text-white">{late}</div>
          </div>
        </div>
      </div>

      {/* Payment Trend Bar Chart */}
      <div className="glass-card rounded-[26px] p-4 space-y-4">
        <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">Payment Trend</h2>

        <div className="flex items-end justify-around h-32 pt-2 border-b border-slate-300/40 dark:border-white/10 pb-2">
          {months.map((m) => {
            const onH = Math.max((m.onTime / maxBar) * 100, m.onTime > 0 ? 18 : 6);
            const lateH = (m.late / maxBar) * 100;
            return (
              <div key={m.label} className="flex flex-col items-center gap-1.5 h-full justify-end w-12">
                <div className="flex items-end gap-1 h-full w-full justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${onH}%` }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                    className="w-4 rounded-t-lg bg-gradient-to-t from-blue-600 via-indigo-500 to-cyan-400"
                    title={`On Time: ${m.onTime}`}
                  />
                  {m.late > 0 && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(lateH, 14)}%` }}
                      transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                      className="w-4 rounded-t-lg bg-gradient-to-t from-amber-500 to-orange-400"
                      title={`Late: ${m.late}`}
                    />
                  )}
                </div>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{m.label}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> On Time
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Late
          </span>
        </div>
      </div>

      {/* Grace Period Usage */}
      <div className="glass-card rounded-2xl p-4 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 flex items-center justify-center shrink-0">
          <Hourglass size={19} />
        </div>
        <div>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Grace Period Usage</div>
          <div className="text-sm font-extrabold text-slate-900 dark:text-white">
            {graceUsed} bill{graceUsed === 1 ? '' : 's'} ({gracePct}%)
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Paid within +1 day grace</div>
        </div>
      </div>
    </div>
  );
}

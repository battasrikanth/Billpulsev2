import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlarmClock } from 'lucide-react';

const SNOOZE_OPTIONS = [
  { id: '1h', label: '1 Hour', minutes: 60 },
  { id: '3h', label: '3 Hours', minutes: 180 },
  { id: '1d', label: '1 Day', minutes: 1440 },
  { id: 'custom', label: 'Custom...', minutes: 30 },
];

export default function SnoozeModal({ bill, isOpen, onClose, onConfirm }) {
  const [selected, setSelected] = useState('3h');
  const [customMins, setCustomMins] = useState(45);

  if (!bill) return null;

  const handleSet = () => {
    const opt = SNOOZE_OPTIONS.find((o) => o.id === selected);
    const mins = selected === 'custom' ? Math.max(5, Number(customMins) || 30) : opt.minutes;
    onConfirm(bill, mins);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-sm rounded-[32px] p-6 space-y-5"
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white shadow-lg">
                <AlarmClock size={32} />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Snooze Reminder</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Remind me again in:</p>
            </div>

            <div className="space-y-2.5">
              {SNOOZE_OPTIONS.map((opt) => {
                const active = selected === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelected(opt.id)}
                    className={`w-full px-4 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold transition-all ${
                      active
                        ? 'glass-card ring-2 ring-indigo-500 text-slate-900 dark:text-white'
                        : 'soft-pill text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        active ? 'border-indigo-500' : 'border-slate-400'
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
                    </span>
                    {opt.label}
                  </motion.button>
                );
              })}

              {selected === 'custom' && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="number"
                    min="5"
                    max="4320"
                    value={customMins}
                    onChange={(e) => setCustomMins(e.target.value)}
                    className="w-full soft-pill rounded-2xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">mins</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="tactile-btn-soft py-3 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Cancel
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSet}
                className="tactile-btn py-3 rounded-2xl text-xs font-bold text-white"
              >
                Set
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

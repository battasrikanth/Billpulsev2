import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CalendarCheck, Home } from 'lucide-react';
import { formatDisplayDate } from '../utils/dateLogic';

export default function PaymentDoneModal({ info, onClose }) {
  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-lg p-5"
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
            className="glass-card w-full max-w-sm rounded-[36px] p-7 text-center space-y-5 relative overflow-hidden"
          >
            {/* Confetti dots */}
            <div className="absolute top-6 left-10 w-2.5 h-2.5 rounded-full bg-amber-400 animate-bounce" />
            <div className="absolute top-12 right-10 w-2 h-2 rounded-full bg-pink-400 animate-ping" />
            <div className="absolute top-20 left-16 w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <div className="absolute top-8 right-20 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-bounce" />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
              className="w-24 h-24 rounded-full mx-auto bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-[0_0_35px_rgba(16,185,129,0.55)]"
            >
              <Check size={48} strokeWidth={3} />
            </motion.div>

            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Payment Done!</h2>
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">{info.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                Next due date is recalculated from today.
              </p>
            </div>

            <div className="rounded-2xl p-4 bg-emerald-500/15 border border-emerald-400/35 flex items-center gap-3.5 text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shrink-0">
                <CalendarCheck size={22} />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">Next Due</div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white">
                  {formatDisplayDate(info.nextDueDate)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  (In {info.cycleValue} {info.cycleUnit})
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={onClose}
              className="w-full tactile-btn py-3.5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2"
            >
              <Home size={16} /> Great!
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

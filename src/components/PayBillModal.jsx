import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PAYMENT_APPS, openPaymentAppShortcut } from '../utils/paymentApps';

export default function PayBillModal({ bill, isOpen, onClose, onMarkPaid }) {
  if (!bill) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 backdrop-blur-md p-3"
        >
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-md rounded-[32px] p-5 pb-6 space-y-5"
          >
            {/* Drag handle */}
            <div className="w-10 h-1.5 rounded-full bg-slate-400/40 mx-auto" />

            <div className="text-center space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Pay Bill {bill.amount > 0 ? `• ₹${bill.amount}` : ''}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose an app to pay, then mark done
              </p>
            </div>

            {/* 2x2 Payment App Shortcuts Grid */}
            <div className="grid grid-cols-2 gap-3">
              {PAYMENT_APPS.map((app) => (
                <motion.button
                  key={app.id}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  onClick={() => openPaymentAppShortcut(app, bill.category)}
                  className="tactile-btn-soft rounded-2xl p-4 flex flex-col items-center justify-center gap-2.5 hover:ring-2 hover:ring-indigo-400/50 transition-all"
                >
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-md"
                    style={{ backgroundColor: app.color }}
                  >
                    {app.badgeText}
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{app.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Mark Payment Done & Cancel */}
            <div className="space-y-2.5 pt-1">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onClose();
                  onMarkPaid(bill);
                }}
                className="w-full tactile-btn py-3.5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} />
                Payment Done
              </motion.button>

              <button
                onClick={onClose}
                className="w-full py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 underline underline-offset-4"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

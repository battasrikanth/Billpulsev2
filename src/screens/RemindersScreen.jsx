import React from 'react';
import { motion } from 'framer-motion';
import { Bell, ShieldAlert, AlarmClock, Send, Clock } from 'lucide-react';
import { sendTestNotification } from '../utils/notifications';

export default function RemindersScreen({ settings, onChange }) {
  const toggle = (key) => onChange({ ...settings, [key]: !settings[key] });

  return (
    <div className="space-y-4">
      <header className="pt-1 text-center">
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">Reminders</h1>
      </header>

      {/* Notification Toggles */}
      <div className="glass-card rounded-[26px] divide-y divide-slate-200/60 dark:divide-white/10">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-500 dark:text-purple-300 flex items-center justify-center shrink-0">
              <Bell size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Notification Settings</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Get notified on due date & every day until paid.
              </div>
            </div>
          </div>
          <button
            onClick={() => toggle('enabled')}
            className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
              settings.enabled ? 'bg-blue-600' : 'bg-slate-400/40'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                settings.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-500 dark:text-blue-300 flex items-center justify-center shrink-0">
              <ShieldAlert size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Notification Channel</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">High Importance (Android 14)</div>
            </div>
          </div>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Active</span>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-500 dark:text-indigo-300 flex items-center justify-center shrink-0">
              <AlarmClock size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Exact Alarms</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Use exact alarms for precise reminders.</div>
            </div>
          </div>
          <button
            onClick={() => toggle('exactAlarms')}
            className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
              settings.exactAlarms ? 'bg-blue-600' : 'bg-slate-400/40'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                settings.exactAlarms ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reminder Frequency */}
      <div className="glass-card rounded-[26px] p-4 space-y-3">
        <h2 className="text-xs font-extrabold text-slate-900 dark:text-white">Reminder Frequency</h2>
        {[
          { id: 'daily', label: 'Daily (Recommended)' },
          { id: 'every2days', label: 'Every 2 Days' }
        ].map((opt) => {
          const active = settings.frequency === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onChange({ ...settings, frequency: opt.id })}
              className="w-full flex items-center gap-3 py-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  active ? 'border-blue-500' : 'border-slate-400'
                }`}
              >
                {active && <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
              </span>
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Reminder Time */}
      <div className="glass-card rounded-[24px] p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-500 flex items-center justify-center">
            <Clock size={18} />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Reminder Time</div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">{settings.time}</div>
          </div>
        </div>
        <input
          type="time"
          value={settings.time}
          onChange={(e) => onChange({ ...settings, time: e.target.value })}
          className="soft-pill rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
        />
      </div>

      {/* Send Test Notification */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={sendTestNotification}
        className="w-full tactile-btn py-3.5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2"
      >
        <Send size={16} /> Send Test Notification
      </motion.button>
    </div>
  );
}

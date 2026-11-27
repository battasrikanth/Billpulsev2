import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Moon, Sun, Globe, CloudUpload, CloudDownload, Info, ShieldCheck } from 'lucide-react';

export default function SettingsScreen({
  theme,
  onToggleTheme,
  onBack,
  onExportBackup,
  onImportBackup
}) {
  const fileInputRef = useRef(null);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        onImportBackup(data);
        alert('Backup restored successfully!');
      } catch {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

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
        <h1 className="text-base font-extrabold text-slate-900 dark:text-white">Settings</h1>
        <div className="w-9" />
      </header>

      {/* App Preferences */}
      <div className="space-y-2">
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1">App Preferences</h2>
        <div className="glass-card rounded-[24px] divide-y divide-slate-200/60 dark:divide-white/10">
          <button
            onClick={onToggleTheme}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-500 dark:text-indigo-300 flex items-center justify-center">
                {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Theme</span>
            </div>
            <span className="soft-pill px-3 py-1 rounded-full text-xs font-bold text-indigo-600 dark:text-indigo-300 capitalize">
              {theme}
            </span>
          </button>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-500 flex items-center justify-center">
                <Globe size={18} />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Language</span>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">English</span>
          </div>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="space-y-2">
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1">Backup & Restore</h2>
        <div className="glass-card rounded-[24px] divide-y divide-slate-200/60 dark:divide-white/10">
          <button
            onClick={onExportBackup}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                <CloudUpload size={18} />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Backup Data (JSON)</span>
            </div>
            <span className="text-xs font-bold text-indigo-500">Export →</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-500 flex items-center justify-center">
                <CloudDownload size={18} />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Restore Data</span>
            </div>
            <span className="text-xs font-bold text-indigo-500">Import →</span>
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileChange} className="hidden" />
        </div>
      </div>

      {/* About */}
      <div className="space-y-2">
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1">About</h2>
        <div className="glass-card rounded-[24px] divide-y divide-slate-200/60 dark:divide-white/10">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Info size={18} className="text-slate-400" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">App Version</span>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">v1.0.0</span>
          </div>

          <button
            onClick={() => setShowPrivacy(!showPrivacy)}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-emerald-500" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">Privacy Policy</span>
            </div>
            <span className="text-xs text-slate-400">{showPrivacy ? 'Hide' : 'View'}</span>
          </button>

          {showPrivacy && (
            <div className="p-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              BillPulse is 100% offline-first. All bill schedules and payment history stay stored locally on your device. No financial data or personal details are ever uploaded to external servers.
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-2">
        Made with ❤️ for your financial peace
      </p>
    </div>
  );
}

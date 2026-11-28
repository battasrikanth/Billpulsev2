import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, BarChart2, Bell, PlusCircle } from 'lucide-react';
import HomeScreen from './screens/HomeScreen';
import AddEditBillScreen from './screens/AddEditBillScreen';
import BillDetailsScreen from './screens/BillDetailsScreen';
import AllBillsScreen from './screens/AllBillsScreen';
import PaymentHistoryScreen from './screens/PaymentHistoryScreen';
import StatsScreen from './screens/StatsScreen';
import RemindersScreen from './screens/RemindersScreen';
import SettingsScreen from './screens/SettingsScreen';
import PayBillModal from './components/PayBillModal';
import SnoozeModal from './components/SnoozeModal';
import PaymentDoneModal from './components/PaymentDoneModal';
import {
  calculateNextDueDate,
  getDaysDiff,
  getTodayStr
} from './utils/dateLogic';
import {
  initNotificationPermissions,
  syncBillNotifications,
  scheduleSnoozeNotification,
  syncWidgetData
} from './utils/notifications';
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';


const STORAGE_BILLS = 'billpulse_v2_bills';
const STORAGE_HISTORY = 'billpulse_v2_history';
const STORAGE_THEME = 'billpulse_v2_theme';
const STORAGE_REMINDERS = 'billpulse_v2_reminders';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_THEME) || 'dark');

  const [bills, setBills] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BILLS);
      if (saved) return JSON.parse(saved);
    } catch {}
    const today = getTodayStr();
    return [
      {
        id: 'bill-sample-1',
        category: 'Mobile Recharge',
        title: 'Mobile Recharge',
        description: 'Jio • 28 Days Plan',
        amount: 299,
        lastPaidDate: today,
        cycleValue: 28,
        cycleUnit: 'days',
        nextDueDate: today
      },
      {
        id: 'bill-sample-2',
        category: 'Electricity',
        title: 'Electricity Bill',
        description: 'TS Southern Power',
        amount: 850,
        lastPaidDate: today,
        cycleValue: 1,
        cycleUnit: 'months',
        nextDueDate: calculateNextDueDate(today, 6, 'days')
      },
      {
        id: 'bill-sample-3',
        category: 'Broadband',
        title: 'Broadband',
        description: 'Airtel Fiber',
        amount: 799,
        lastPaidDate: today,
        cycleValue: 1,
        cycleUnit: 'months',
        nextDueDate: calculateNextDueDate(today, 9, 'days')
      }
    ];
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HISTORY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [reminderSettings, setReminderSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REMINDERS);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      enabled: true,
      exactAlarms: true,
      frequency: 'daily',
      time: '09:00'
    };
  });

  // Screen routing state
  const [screen, setScreen] = useState('home'); // home | stats | reminders | add | details | all | history | settings
  const [selectedBillId, setSelectedBillId] = useState(null);
  const [editingBill, setEditingBill] = useState(null);
  const [historyFilterBill, setHistoryFilterBill] = useState(null);

  // Modals
  const [payModalBill, setPayModalBill] = useState(null);
  const [snoozeModalBill, setSnoozeModalBill] = useState(null);
  const [paymentDoneInfo, setPaymentDoneInfo] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    initNotificationPermissions();
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_BILLS, JSON.stringify(bills));
    syncBillNotifications(bills, reminderSettings);
    syncWidgetData(bills, history);
  }, [bills, reminderSettings, history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_REMINDERS, JSON.stringify(reminderSettings));
  }, [reminderSettings]);

  const handleSaveBill = (data) => {
    const nextDueDate = calculateNextDueDate(data.lastPaidDate, data.cycleValue, data.cycleUnit);
    if (data.id) {
      setBills((prev) =>
        prev.map((b) => (b.id === data.id ? { ...b, ...data, nextDueDate } : b))
      );
      setSelectedBillId(data.id);
      setEditingBill(null);
      setScreen('details');
    } else {
      const created = {
        ...data,
        id: `bill-${Date.now()}`,
        nextDueDate
      };
      setBills((prev) => [created, ...prev]);
      setScreen('home');
    }
  };

  const handleMarkPaymentDone = (bill) => {
    const today = getTodayStr();
    const diff = getDaysDiff(bill.nextDueDate, today);
    const isOnTime = diff >= -1;
    const usedGrace = diff === -1;
    const nextDueDate = calculateNextDueDate(today, bill.cycleValue, bill.cycleUnit);

    const logEntry = {
      id: `pay-${Date.now()}`,
      billId: bill.id,
      title: bill.title,
      category: bill.category,
      amount: bill.amount || 0,
      dueDate: bill.nextDueDate,
      paidDate: today,
      onTime: isOnTime,
      usedGrace
    };

    setHistory((prev) => [logEntry, ...prev]);
    setBills((prev) =>
      prev.map((item) =>
        item.id === bill.id ? { ...item, lastPaidDate: today, nextDueDate } : item
      )
    );

    setPaymentDoneInfo({
      title: bill.title,
      nextDueDate,
      cycleValue: bill.cycleValue,
      cycleUnit: bill.cycleUnit
    });
  };

  const handleDeleteBill = (id) => {
    setBills((prev) => prev.filter((b) => b.id !== id));
    setSelectedBillId(null);
    setScreen('home');
  };

    const handleExportBackup = async () => {
    const fileName = `billpulse-backup-${getTodayStr()}.json`;
    const jsonString = JSON.stringify(
      { bills, history, reminderSettings, exportedAt: new Date().toISOString() },
      null,
      2
    );

    if (Capacitor.isNativePlatform()) {
      try {
        await Filesystem.writeFile({
          path: fileName,
          data: jsonString,
          directory: Directory.Cache,
          encoding: Encoding.UTF8
        });
        const { uri } = await Filesystem.getUri({
          path: fileName,
          directory: Directory.Cache
        });
        await Share.share({
          title: 'BillPulse Backup',
          text: 'Your BillPulse recurring bills backup file',
          url: uri,
          dialogTitle: 'Save or Share BillPulse Backup'
        });
      } catch (err) {
        alert('Backup export failed: ' + (err?.message || 'Please try again'));
      }
    } else {
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    }
  };
  
  const handleImportBackup = (data) => {
    if (Array.isArray(data.bills)) setBills(data.bills);
    if (Array.isArray(data.history)) setHistory(data.history);
    if (data.reminderSettings) setReminderSettings(data.reminderSettings);
  };

  const selectedBill = bills.find((b) => b.id === selectedBillId) || null;
  const showBottomNav = ['home', 'stats', 'reminders', 'all'].includes(screen);

  return (
    <div className="min-h-screen relative overflow-x-hidden pb-24">
      {/* Ambient Background Mesh Glows (Adapts to Light & Dark Theme) */}
      <div className="fixed top-[-12%] left-[-15%] w-80 h-80 rounded-full bg-blue-500/25 dark:bg-indigo-600/30 blur-[110px] pointer-events-none" />
      <div className="fixed top-[28%] right-[-18%] w-80 h-80 rounded-full bg-purple-400/20 dark:bg-purple-600/25 blur-[110px] pointer-events-none" />
      <div className="fixed bottom-[-5%] left-[10%] w-80 h-80 rounded-full bg-cyan-400/20 dark:bg-blue-600/20 blur-[110px] pointer-events-none" />

      <main className="max-w-md mx-auto px-4 pt-5 relative z-10">
        {screen === 'home' && (
          <HomeScreen
            bills={bills}
            history={history}
            onOpenSettings={() => setScreen('settings')}
            onSelectBill={(bill) => {
              setSelectedBillId(bill.id);
              setScreen('details');
            }}
            onOpenAllBills={() => setScreen('all')}
            onQuickPay={(bill) => setPayModalBill(bill)}
            onSnooze={(bill) => setSnoozeModalBill(bill)}
          />
        )}

        {screen === 'add' && (
          <AddEditBillScreen
            editingBill={editingBill}
            onBack={() => {
              setEditingBill(null);
              setScreen(selectedBillId ? 'details' : 'home');
            }}
            onSave={handleSaveBill}
          />
        )}

        {screen === 'details' && (
          <BillDetailsScreen
            bill={selectedBill}
            history={history}
            onBack={() => {
              setSelectedBillId(null);
              setScreen('home');
            }}
            onEdit={(bill) => {
              setEditingBill(bill);
              setScreen('add');
            }}
            onDelete={handleDeleteBill}
            onOpenPayModal={(bill) => setPayModalBill(bill)}
            onViewAllHistory={(bill) => {
              setHistoryFilterBill(bill);
              setScreen('history');
            }}
          />
        )}

        {screen === 'all' && (
          <AllBillsScreen
            bills={bills}
            onBack={() => setScreen('home')}
            onSelectBill={(bill) => {
              setSelectedBillId(bill.id);
              setScreen('details');
            }}
          />
        )}

        {screen === 'history' && (
          <PaymentHistoryScreen
            bill={historyFilterBill}
            history={history}
            onBack={() => setScreen(historyFilterBill ? 'details' : 'home')}
          />
        )}

        {screen === 'stats' && <StatsScreen history={history} />}

        {screen === 'reminders' && (
          <RemindersScreen settings={reminderSettings} onChange={setReminderSettings} />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            onBack={() => setScreen('home')}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
          />
        )}
      </main>

      {/* Bottom 4-Tab Glass Navigation Bar */}
      {showBottomNav && (
        <nav className="fixed bottom-0 inset-x-0 z-40 nav-glass">
          <div className="max-w-md mx-auto grid grid-cols-4 px-2 py-2.5">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'stats', label: 'Stats', icon: BarChart2 },
              { id: 'reminders', label: 'Reminders', icon: Bell },
              { id: 'add', label: 'Add', icon: PlusCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = screen === tab.id || (tab.id === 'home' && screen === 'all');
              return (
                <motion.button
                  key={tab.id}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    if (tab.id === 'add') setEditingBill(null);
                    setScreen(tab.id);
                  }}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition-all ${
                    active
                      ? 'tactile-btn text-white mx-1'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-[10px] font-bold">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Modals */}
      <PayBillModal
        bill={payModalBill}
        isOpen={Boolean(payModalBill)}
        onClose={() => setPayModalBill(null)}
        onMarkPaid={handleMarkPaymentDone}
      />

      <SnoozeModal
        bill={snoozeModalBill}
        isOpen={Boolean(snoozeModalBill)}
        onClose={() => setSnoozeModalBill(null)}
        onConfirm={(bill, mins) => scheduleSnoozeNotification(bill, mins)}
      />

      <PaymentDoneModal
        info={paymentDoneInfo}
        onClose={() => {
          setPaymentDoneInfo(null);
          setScreen('home');
        }}
      />
    </div>
  );
}

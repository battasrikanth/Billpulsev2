import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Preferences } from '@capacitor/preferences';
import { parseLocalDate, getBillStatus, formatDisplayDate } from './dateLogic';

export async function initNotificationPermissions() {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') {
      await LocalNotifications.requestPermissions();
    }
    await LocalNotifications.createChannel({
      id: 'billpulse_reminders',
      name: 'Bill Payment Reminders',
      description: 'Persistent daily reminders from due date until payment is completed',
      importance: 5,
      visibility: 1,
      vibration: true,
    });
  } catch (err) {
    console.warn('Notification permission setup skipped:', err);
  }
}

function hashBillId(billId, offset = 0) {
  let hash = 0;
  for (let i = 0; i < billId.length; i++) {
    hash = (hash << 5) - hash + billId.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash % 100000) * 100 + offset;
}

export async function syncBillNotifications(bills, reminderSettings) {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const pending = await LocalNotifications.getPending();
    if (pending.notifications.length > 0) {
      await LocalNotifications.cancel({ notifications: pending.notifications });
    }
    if (reminderSettings && !reminderSettings.enabled) return;

    const [hourStr, minStr] = (reminderSettings?.time || '09:00').split(':');
    const targetHour = parseInt(hourStr, 10) || 9;
    const targetMin = parseInt(minStr, 10) || 0;
    const stepDays = reminderSettings?.frequency === 'every2days' ? 2 : 1;

    const toSchedule = [];
    const now = new Date();

    for (const bill of bills) {
      const dueDate = parseLocalDate(bill.nextDueDate);
      for (let dayOffset = 0; dayOffset < 14; dayOffset += stepDays) {
        const triggerDate = new Date(dueDate);
        triggerDate.setDate(triggerDate.getDate() + dayOffset);
        triggerDate.setHours(targetHour, targetMin, 0, 0);

        if (triggerDate <= now) {
          continue;
        }

        toSchedule.push({
          id: hashBillId(bill.id, dayOffset),
          title: dayOffset === 0 ? `Bill Due Today: ${bill.title}` : `Pending Bill (${dayOffset}d overdue): ${bill.title}`,
          body: `${bill.category}${bill.amount ? ` • ₹${bill.amount}` : ''} — Open BillPulse to pay & restart cycle.`,
          schedule: { at: triggerDate, allowWhileIdle: true },
          channelId: 'billpulse_reminders',
          extra: { billId: bill.id }
        });
      }
    }

    if (toSchedule.length > 0) {
      await LocalNotifications.schedule({ notifications: toSchedule.slice(0, 60) });
    }
  } catch (err) {
    console.warn('Notification scheduling error:', err);
  }
}

export async function scheduleSnoozeNotification(bill, minutes) {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const triggerAt = new Date(Date.now() + minutes * 60 * 1000);
    await LocalNotifications.schedule({
      notifications: [
        {
          id: hashBillId(bill.id, 99),
          title: `Snoozed Reminder: ${bill.title}`,
          body: `${bill.category}${bill.amount ? ` • ₹${bill.amount}` : ''} is waiting to be paid.`,
          schedule: { at: triggerAt, allowWhileIdle: true },
          channelId: 'billpulse_reminders',
        }
      ]
    });
  } catch (err) {
    console.warn('Snooze error:', err);
  }
}

export async function sendTestNotification() {
  if (!Capacitor.isNativePlatform()) {
    alert('Test Notification: "BillPulse reminders are active!" (Native Android notification triggers on phone)');
    return;
  }
  try {
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 999999,
          title: 'BillPulse Reminder Active',
          body: 'High-importance exact reminders are configured and working smoothly!',
          schedule: { at: new Date(Date.now() + 2000), allowWhileIdle: true },
          channelId: 'billpulse_reminders',
        }
      ]
    });
  } catch (err) {
    console.warn('Test notification error:', err);
  }
}

/**
 * Syncs lightweight summary into Capacitor Preferences (Android SharedPreferences: CapacitorStorage)
 * so native Android 14 Home-Screen Widgets can display live bill stats!
 */
export async function syncWidgetData(bills, history) {
  try {
    const sorted = [...bills].sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
    const nextBill = sorted[0];
    const totalCompleted = history.length;
    const onTimeCount = history.filter((h) => h.onTime).length;
    const onTimeRate = totalCompleted > 0 ? Math.round((onTimeCount / totalCompleted) * 100) : 100;
    const pendingCount = bills.filter((b) => getBillStatus(b.nextDueDate).isPending).length;

    const payload = {
      onTimeRate: `${onTimeRate}%`,
      onTimeSub: `${onTimeCount} of ${totalCompleted} on time`,
      pendingCount: String(pendingCount),
      totalBills: String(bills.length),
      nextTitle: nextBill ? nextBill.title : 'All Caught Up',
      nextSub: nextBill ? `${nextBill.cycleValue} ${nextBill.cycleUnit} • ${nextBill.category}` : 'No upcoming bills',
      nextAmount: nextBill && nextBill.amount ? `₹${nextBill.amount}` : '',
      nextDueBadge: nextBill ? `${getBillStatus(nextBill.nextDueDate).shortLabel}, ${formatDisplayDate(nextBill.nextDueDate)}` : 'No Due Date',
      nextCountdown: nextBill ? getBillStatus(nextBill.nextDueDate).label : 'Clear',
      bill1: sorted[0] ? `${sorted[0].title}  •  ${getBillStatus(sorted[0].nextDueDate).shortLabel}${sorted[0].amount ? ` (₹${sorted[0].amount})` : ''}` : 'No upcoming bills',
      bill2: sorted[1] ? `${sorted[1].title}  •  ${getBillStatus(sorted[1].nextDueDate).shortLabel}${sorted[1].amount ? ` (₹${sorted[1].amount})` : ''}` : '',
      bill3: sorted[2] ? `${sorted[2].title}  •  ${getBillStatus(sorted[2].nextDueDate).shortLabel}${sorted[2].amount ? ` (₹${sorted[2].amount})` : ''}` : '',
    };

    for (const [key, value] of Object.entries(payload)) {
      await Preferences.set({ key: `widget_${key}`, value });
    }
  } catch (err) {
    console.warn('Widget data sync skipped:', err);
  }
}

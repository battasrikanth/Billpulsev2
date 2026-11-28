import { Capacitor } from '@capacitor/core';
import { AppLauncher } from '@capacitor/app-launcher';

export const PAYMENT_APPS = [
  {
    id: 'phonepe',
    name: 'PhonePe',
    pkg: 'com.phonepe.app',
    rechargeUrl: 'phonepe://recharge',
    color: '#5f259f',
    badgeText: 'पे',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.phonepe.app'
  },
  {
    id: 'gpay',
    name: 'Google Pay',
    pkg: 'com.google.android.apps.nbu.paisa.user',
    rechargeUrl: 'https://pay.google.com/intl/en_in/about/',
    color: '#2563eb',
    badgeText: 'GPay',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user'
  },
  {
    id: 'amazonpay',
    name: 'Amazon Pay',
    pkg: 'in.amazon.mShop.android.shopping',
    rechargeUrl: 'https://www.amazon.in/hfc/mobileRecharge',
    color: '#f59e0b',
    badgeText: 'aPay',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=in.amazon.mShop.android.shopping'
  },
  {
    id: 'paytm',
    name: 'Paytm',
    pkg: 'net.one97.paytm',
    rechargeUrl: 'paytmmp://mobile_prepaid',
    color: '#0284c7',
    badgeText: 'Paytm',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=net.one97.paytm'
  }
];

export async function openPaymentAppShortcut(app, category = '') {
  const isMobileRecharge =
    category.toLowerCase().includes('mobile') ||
    category.toLowerCase().includes('recharge');

  if (!Capacitor.isNativePlatform()) {
    window.open(app.playStoreUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  try {
    const { value: isInstalled } = await AppLauncher.canOpenUrl({ url: app.pkg });

    if (!isInstalled) {
      await AppLauncher.openUrl({ url: app.playStoreUrl });
      return;
    }

    // If Mobile Recharge, try the recharge deep link first
    if (isMobileRecharge && app.rechargeUrl) {
      try {
        const res = await AppLauncher.openUrl({ url: app.rechargeUrl });
        if (res && res.completed) return;
      } catch {
        // Fallback to opening the app normally
      }
    }

    // Open the installed app directly
    await AppLauncher.openUrl({ url: app.pkg });
  } catch {
    await AppLauncher.openUrl({ url: app.playStoreUrl });
  }
}

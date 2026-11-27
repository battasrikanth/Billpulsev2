export const PAYMENT_APPS = [
  {
    id: 'phonepe',
    name: 'PhonePe',
    pkg: 'com.phonepe.app',
    scheme: 'phonepe://',
    color: '#5f259f',
    badgeText: 'पे',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.phonepe.app'
  },
  {
    id: 'gpay',
    name: 'Google Pay',
    pkg: 'com.google.android.apps.nbu.paisa.user',
    scheme: 'tez://',
    color: '#2563eb',
    badgeText: 'GPay',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user'
  },
  {
    id: 'amazonpay',
    name: 'Amazon Pay',
    pkg: 'in.amazon.mShop.android.shopping',
    scheme: 'com.amazon.mobile.shopping://',
    color: '#f59e0b',
    badgeText: 'aPay',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=in.amazon.mShop.android.shopping'
  },
  {
    id: 'paytm',
    name: 'Paytm',
    pkg: 'net.one97.paytm',
    scheme: 'paytmmp://',
    color: '#0284c7',
    badgeText: 'Paytm',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=net.one97.paytm'
  }
];

/**
 * Normal lightweight app shortcut link:
 * Uses standard Android intent:// URL with S.browser_fallback_url to Play Store.
 * If the app is installed on Android, it launches the app directly;
 * if not installed, it redirects to Google Play Store.
 */
export function openPaymentAppShortcut(app) {
  const isAndroid = /Android/i.test(navigator.userAgent);
  if (isAndroid) {
    const fallback = encodeURIComponent(app.playStoreUrl);
    const intentUrl = `intent://#Intent;package=${app.pkg};S.browser_fallback_url=${fallback};end`;
    window.location.href = intentUrl;
  } else {
    window.open(app.playStoreUrl, '_blank', 'noopener,noreferrer');
  }
}

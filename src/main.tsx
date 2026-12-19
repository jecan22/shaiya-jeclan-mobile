import {createRoot} from 'react-dom/client';
import App from './App';
import {I18nProvider} from './i18n/I18nContext';
import './index.css';

import {isNativeApk} from './shaiya/patchMobileNative';

if (
  (import.meta.env.DEV || import.meta.env.MODE === 'apk' || isNativeApk()) &&
  typeof navigator !== 'undefined' &&
  'serviceWorker' in navigator
) {
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => {
      for (const reg of regs) {
        void reg.unregister();
      }
    })
    .catch(() => {});
  if ((import.meta.env.MODE === 'apk' || isNativeApk()) && typeof caches !== 'undefined') {
    caches
      .keys()
      .then((keys) => {
        for (const key of keys) {
          if (key !== 'shaiya-patch-mobile-v1') {
            void caches.delete(key);
          }
        }
      })
      .catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(
  <I18nProvider>
    <App />
  </I18nProvider>
);

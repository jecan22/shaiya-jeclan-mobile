import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shaiya.jeclanmobile',
  appName: 'Shaiya JeClan Mobile',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#0e0c09',
    webContentsDebuggingEnabled: true,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;

import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useState } from 'react';

import { OfflineBanner } from '@/components/common';
import { DialogHost, ToastHost } from '@/components/feedback';
import { logger } from '@/core/logger/logger';
import { NavigationRoot } from '@/navigation/NavigationRoot';

import { AppProviders } from './AppProviders';
import { bootstrap } from './bootstrap';

void SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 200, fade: true });

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    bootstrap()
      .catch(e => logger.error('bootstrap failed', e))
      .finally(() => setReady(true));
  }, []);

  const onNavigationReady = useCallback(() => {
    void SplashScreen.hideAsync();
  }, []);

  if (!ready) return null;

  return (
    <AppProviders>
      <NavigationRoot onReady={onNavigationReady} />
      <OfflineBanner />
      <ToastHost />
      <DialogHost />
    </AppProviders>
  );
}

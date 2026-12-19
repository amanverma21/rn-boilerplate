import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform, type AppStateStatus } from 'react-native';

import { isApiError } from '@/core/api';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      // httpClient already retries network/5xx; only retry once more at the query level.
      retry: (failureCount, error) => failureCount < 1 && (!isApiError(error) || error.isRetryable),
      refetchOnWindowFocus: true,
    },
    mutations: {
      // Never auto-retry writes: the first attempt may have succeeded.
      retry: false,
    },
  },
});

/** Refetch on reconnect and on app foreground, the React Native way. */
export const setupQueryManagers = () => {
  // onlineManager owns and cleans up the NetInfo subscription.
  onlineManager.setEventListener(setOnline =>
    NetInfo.addEventListener(state => setOnline(!!state.isConnected))
  );

  const onAppStateChange = (status: AppStateStatus) => {
    if (Platform.OS !== 'web') focusManager.setFocused(status === 'active');
  };
  const sub = AppState.addEventListener('change', onAppStateChange);

  return () => {
    sub.remove();
  };
};

/** Central query keys. Add one factory per module to avoid key collisions. */
export const queryKeys = {
  home: {
    all: ['home'] as const,
    posts: () => [...queryKeys.home.all, 'posts'] as const,
  },
  user: {
    me: ['user', 'me'] as const,
  },
};

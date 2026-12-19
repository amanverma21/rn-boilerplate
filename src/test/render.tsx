import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react-native';
import { type PropsWithChildren, type ReactElement } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/theme';

const metrics = {
  frame: { x: 0, y: 0, width: 375, height: 812 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/** Fresh QueryClient per test: no cache leaks, no retries slowing failures down. */
export const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });

/** render() with every provider a screen or component expects. */
export const renderWithProviders = (
  ui: ReactElement,
  options?: RenderOptions & { queryClient?: QueryClient }
) => {
  const queryClient = options?.queryClient ?? createTestQueryClient();
  const Wrapper = ({ children }: PropsWithChildren) => (
    <SafeAreaProvider initialMetrics={metrics}>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
  return { queryClient, ...render(ui, { wrapper: Wrapper, ...options }) };
};

export * from '@testing-library/react-native';

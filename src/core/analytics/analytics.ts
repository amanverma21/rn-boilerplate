import { logger } from '@/core/logger/logger';

export type AnalyticsProps = Record<string, string | number | boolean | null | undefined>;

/** Adapter for one vendor (Firebase, Mixpanel, Amplitude, PostHog...). */
export interface IAnalyticsProvider {
  name: string;
  track: (event: string, props?: AnalyticsProps) => void;
  screen?: (screenName: string, props?: AnalyticsProps) => void;
  identify?: (userId: string, traits?: AnalyticsProps) => void;
  reset?: () => void;
}

const providers: IAnalyticsProvider[] = [];

const safely = (provider: IAnalyticsProvider, fn: () => void) => {
  try {
    fn();
  } catch (e) {
    logger.warn(`analytics provider "${provider.name}" failed`, e);
  }
};

const devProvider: IAnalyticsProvider = {
  name: 'dev-console',
  track: (event, props) => logger.debug(`📊 ${event}`, props),
  screen: (name, props) => logger.debug(`📱 screen ${name}`, props),
};

/**
 * Vendor-agnostic analytics facade. Feature code never imports vendor SDKs.
 * Register real providers at startup with `analytics.register(provider)`.
 */
export const analytics = {
  register: (provider: IAnalyticsProvider) => {
    providers.push(provider);
  },
  track: (event: string, props?: AnalyticsProps) =>
    providers.forEach(p => safely(p, () => p.track(event, props))),
  screen: (screenName: string, props?: AnalyticsProps) =>
    providers.forEach(p => safely(p, () => p.screen?.(screenName, props))),
  identify: (userId: string, traits?: AnalyticsProps) =>
    providers.forEach(p => safely(p, () => p.identify?.(userId, traits))),
  reset: () => providers.forEach(p => safely(p, () => p.reset?.())),
};

if (__DEV__) analytics.register(devProvider);

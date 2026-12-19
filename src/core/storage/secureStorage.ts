import * as SecureStore from 'expo-secure-store';

import { logger } from '@/core/logger/logger';

/** Keychain / Keystore backed storage. Use for tokens and other secrets only. */
export const secureStorage = {
  get: async (key: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (e) {
      logger.error(`secureStorage.get failed for "${key}"`, e);
      return null;
    }
  },
  set: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  remove: (key: string) => SecureStore.deleteItemAsync(key),
};

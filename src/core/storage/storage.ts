import { MMKV } from 'react-native-mmkv';

import { logger } from '@/core/logger/logger';

/** Fast synchronous key-value storage for non-sensitive data. Use secureStorage for secrets. */
export const mmkv = new MMKV({ id: 'app-storage' });

export const storage = {
  getString: (key: string) => mmkv.getString(key),
  setString: (key: string, value: string) => mmkv.set(key, value),
  getBoolean: (key: string) => mmkv.getBoolean(key),
  setBoolean: (key: string, value: boolean) => mmkv.set(key, value),
  getNumber: (key: string) => mmkv.getNumber(key),
  setNumber: (key: string, value: number) => mmkv.set(key, value),
  getJSON: <T>(key: string): T | undefined => {
    const raw = mmkv.getString(key);
    if (raw === undefined) return undefined;
    try {
      return JSON.parse(raw) as T;
    } catch {
      logger.warn(`storage: corrupt JSON for "${key}", dropping it`);
      mmkv.delete(key);
      return undefined;
    }
  },
  setJSON: (key: string, value: unknown) => mmkv.set(key, JSON.stringify(value)),
  remove: (key: string) => mmkv.delete(key),
  clearAll: () => mmkv.clearAll(),
};

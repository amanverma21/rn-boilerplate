import { createJSONStorage, type StateStorage } from 'zustand/middleware';

import { mmkv } from './storage';

const mmkvStateStorage: StateStorage = {
  getItem: name => mmkv.getString(name) ?? null,
  setItem: (name, value) => mmkv.set(name, value),
  removeItem: name => mmkv.delete(name),
};

/** Persist adapter for zustand `persist` middleware, backed by MMKV. */
export const zustandStorage = createJSONStorage(() => mmkvStateStorage);

import { create } from 'zustand';

export type ToastType = 'success' | 'error' | 'info';

export interface IToast {
  id: number;
  type: ToastType;
  message: string;
  durationMs: number;
}

interface IToastState {
  queue: IToast[];
  push: (toast: Omit<IToast, 'id'>) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;
const MAX_QUEUE = 3;

export const useToastStore = create<IToastState>(set => ({
  queue: [],
  push: toast =>
    set(state => {
      // Drop exact duplicates that are already showing (e.g. the same error from parallel requests).
      if (state.queue.some(t => t.message === toast.message && t.type === toast.type)) return state;
      return { queue: [...state.queue, { ...toast, id: nextId++ }].slice(-MAX_QUEUE) };
    }),
  dismiss: id => set(state => ({ queue: state.queue.filter(t => t.id !== id) })),
}));

const show =
  (type: ToastType) =>
  (message: string, durationMs = type === 'error' ? 4000 : 2500) =>
    useToastStore.getState().push({ type, message, durationMs });

/** Imperative toasts from anywhere (hooks, services' callers). The host is mounted once in App. */
export const toast = {
  success: show('success'),
  error: show('error'),
  info: show('info'),
};

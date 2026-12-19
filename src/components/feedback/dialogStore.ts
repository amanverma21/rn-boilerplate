import { create } from 'zustand';

export interface IDialogOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Red confirm button for irreversible actions. */
  destructive?: boolean;
}

interface IDialogState {
  current: (IDialogOptions & { resolve: (confirmed: boolean) => void }) | null;
  open: (options: IDialogOptions) => Promise<boolean>;
  close: (confirmed: boolean) => void;
}

export const useDialogStore = create<IDialogState>((set, get) => ({
  current: null,
  open: options =>
    new Promise<boolean>(resolve => {
      // A new dialog cancels any open one so its awaiting caller never hangs.
      get().current?.resolve(false);
      set({ current: { ...options, resolve } });
    }),
  close: confirmed => {
    get().current?.resolve(confirmed);
    set({ current: null });
  },
}));

/**
 * Promise-based confirm dialog:
 * if (await dialog.confirm({ title: 'Delete?', destructive: true })) { ... }
 */
export const dialog = {
  confirm: (options: IDialogOptions) => useDialogStore.getState().open(options),
};

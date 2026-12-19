import { act } from '@testing-library/react-native';

import { dialog, useDialogStore } from '../dialogStore';
import { toast, useToastStore } from '../toastStore';

describe('toast', () => {
  beforeEach(() => useToastStore.setState({ queue: [] }));

  it('queues toasts and de-duplicates identical ones', () => {
    toast.error('Network error');
    toast.error('Network error');
    toast.success('Saved');
    expect(useToastStore.getState().queue.map(t => t.message)).toEqual(['Network error', 'Saved']);
  });

  it('keeps at most 3 toasts', () => {
    ['a', 'b', 'c', 'd'].forEach(m => toast.info(m));
    expect(useToastStore.getState().queue.map(t => t.message)).toEqual(['b', 'c', 'd']);
  });

  it('dismisses by id', () => {
    toast.info('x');
    const [first] = useToastStore.getState().queue;
    useToastStore.getState().dismiss(first!.id);
    expect(useToastStore.getState().queue).toHaveLength(0);
  });
});

describe('dialog.confirm', () => {
  it('resolves with the user choice', async () => {
    const pending = dialog.confirm({ title: 'Delete?' });
    expect(useDialogStore.getState().current?.title).toBe('Delete?');
    act(() => useDialogStore.getState().close(true));
    await expect(pending).resolves.toBe(true);
    expect(useDialogStore.getState().current).toBeNull();
  });

  it('cancels a dialog that gets replaced, so callers never hang', async () => {
    const first = dialog.confirm({ title: 'One' });
    const second = dialog.confirm({ title: 'Two' });
    await expect(first).resolves.toBe(false);
    act(() => useDialogStore.getState().close(true));
    await expect(second).resolves.toBe(true);
  });
});

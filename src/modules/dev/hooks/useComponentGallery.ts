import { type BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCallback, useRef, useState } from 'react';

import { dialog, toast } from '@/components/feedback';
import { useBoolean } from '@/hooks/useBoolean';

/** Demo state for the component gallery. Dev builds only. */
export const useComponentGallery = () => {
  const sheetRef = useRef<BottomSheetModal>(null);
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(false);
  const [segment, setSegment] = useState<'day' | 'week' | 'month'>('week');
  const [chip, setChip] = useState('all');
  const [otp, setOtp] = useState('');
  const [query, setQuery] = useState('');
  const [inputValue, setInputValue] = useState('');
  const overlay = useBoolean();

  const showOverlay = useCallback(() => {
    overlay.on();
    setTimeout(overlay.off, 1500);
  }, [overlay]);

  const confirmDemo = useCallback(async () => {
    const ok = await dialog.confirm({
      title: 'Delete item?',
      message: 'This cannot be undone.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (ok) toast.success('Deleted');
    else toast.info('Cancelled');
  }, []);

  return {
    sheetRef,
    openSheet: () => sheetRef.current?.present(),
    closeSheet: () => sheetRef.current?.dismiss(),
    checked,
    setChecked,
    switchOn,
    setSwitchOn,
    segment,
    setSegment,
    chip,
    setChip,
    otp,
    setOtp,
    query,
    setQuery,
    inputValue,
    setInputValue,
    isOverlayVisible: overlay.value,
    showOverlay,
    confirmDemo,
    toastSuccess: () => toast.success('Saved successfully'),
    toastError: () => toast.error('Something went wrong'),
    toastInfo: () => toast.info('Heads up: new version available'),
  };
};

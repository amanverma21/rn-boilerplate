import { useCallback, useState } from 'react';

/** const sheet = useBoolean(); sheet.on(); sheet.value */
export const useBoolean = (initial = false) => {
  const [value, setValue] = useState(initial);
  const on = useCallback(() => setValue(true), []);
  const off = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue(v => !v), []);
  return { value, setValue, on, off, toggle };
};

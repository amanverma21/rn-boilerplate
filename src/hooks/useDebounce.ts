import { useEffect, useMemo, useRef, useState } from 'react';

/** Value that only updates after `delayMs` without changes. */
export const useDebounce = <T>(value: T, delayMs = 300): T => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
};

/** Stable debounced function that always calls the latest `fn`. Pending call is dropped on unmount. */
export const useDebouncedCallback = <A extends unknown[]>(
  fn: (...args: A) => void,
  delayMs = 300
) => {
  const fnRef = useRef(fn);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  fnRef.current = fn;

  useEffect(() => () => clearTimeout(timer.current), []);

  return useMemo(
    () =>
      (...args: A) => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => fnRef.current(...args), delayMs);
      },
    [delayMs]
  );
};

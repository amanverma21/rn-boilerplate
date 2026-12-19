import { useEffect, useRef } from 'react';

/** setInterval that always calls the latest callback. Pass null to pause. */
export const useInterval = (callback: () => void, delayMs: number | null) => {
  const saved = useRef(callback);
  saved.current = callback;

  useEffect(() => {
    if (delayMs === null) return;
    const id = setInterval(() => saved.current(), delayMs);
    return () => clearInterval(id);
  }, [delayMs]);
};

import { useEffect, useRef, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

/** Current app state, plus an optional callback when the app returns to the foreground. */
export const useAppState = (onForeground?: () => void) => {
  const [state, setState] = useState<AppStateStatus>(AppState.currentState);
  const previous = useRef(AppState.currentState);
  const callback = useRef(onForeground);
  callback.current = onForeground;

  useEffect(() => {
    const sub = AppState.addEventListener('change', next => {
      if (/inactive|background/.test(previous.current) && next === 'active') callback.current?.();
      previous.current = next;
      setState(next);
    });
    return () => sub.remove();
  }, []);

  return state;
};

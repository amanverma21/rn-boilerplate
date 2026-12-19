import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useRef } from 'react';

/**
 * Refetch when the user comes back to a screen (React Navigation keeps screens mounted,
 * so TanStack Query's own refetch-on-mount doesn't fire). Skips the first focus.
 */
export const useRefreshOnFocus = (refetch: () => unknown) => {
  const firstFocus = useRef(true);
  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false;
        return;
      }
      void refetch();
    }, [refetch])
  );
};

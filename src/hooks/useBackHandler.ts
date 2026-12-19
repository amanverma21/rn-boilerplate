import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { BackHandler } from 'react-native';

/**
 * Android hardware back while this screen is focused. Return true to consume the event.
 * Prefer navigation's `beforeRemove` for "discard changes?" prompts; it also covers swipe-back.
 */
export const useBackHandler = (handler: () => boolean) => {
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', handler);
      return () => sub.remove();
    }, [handler])
  );
};

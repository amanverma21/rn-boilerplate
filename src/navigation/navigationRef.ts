import { createNavigationContainerRef } from '@react-navigation/native';

import { type RootStackParamList } from './types';

/** For navigating outside React (push notification handlers, deep link side effects). */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

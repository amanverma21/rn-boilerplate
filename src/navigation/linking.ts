import { type LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';

import { Routes, type RootStackParamList } from './types';

/** Deep links: <scheme>://home, <scheme>://posts/42 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      [Routes.Main]: {
        screens: {
          [Routes.Home]: 'home',
          [Routes.Settings]: 'settings',
        },
      },
      [Routes.PostDetail]: {
        path: 'posts/:postId',
        parse: { postId: Number },
      },
    },
  },
};

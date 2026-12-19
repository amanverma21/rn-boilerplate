import { type BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { type CompositeScreenProps, type NavigatorScreenParams } from '@react-navigation/native';
import { type NativeStackScreenProps } from '@react-navigation/native-stack';

/** Screen names in one place. Navigate with Routes.X, never string literals. */
export const Routes = {
  Login: 'Login',
  Main: 'Main',
  Home: 'Home',
  Settings: 'Settings',
  PostDetail: 'PostDetail',
  ComponentGallery: 'ComponentGallery',
} as const;

export type MainTabParamList = {
  [Routes.Home]: undefined;
  [Routes.Settings]: undefined;
};

export type RootStackParamList = {
  [Routes.Login]: undefined;
  [Routes.Main]: NavigatorScreenParams<MainTabParamList>;
  [Routes.PostDetail]: { postId: number; title?: string };
  [Routes.ComponentGallery]: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

declare global {
  // Makes useNavigation() fully typed everywhere without generics.

  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '@/modules/auth/screens/LoginScreen';
import { ComponentGalleryScreen } from '@/modules/dev/screens/ComponentGalleryScreen';
import { PostDetailScreen } from '@/modules/home/screens/PostDetailScreen';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from '@/theme';

import { MainTabs } from './MainTabs';
import { Routes, type RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/** Auth gate: swapping the screen set resets history, so "back" can't leave a logged-out user inside. */
export const RootNavigator = () => {
  const isAuthenticated = useAuthStore(s => s.status === 'authenticated');
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {isAuthenticated ? (
        <>
          <Stack.Screen name={Routes.Main} component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen
            name={Routes.PostDetail}
            component={PostDetailScreen}
            options={({ route }) => ({ title: route.params.title ?? '' })}
          />
          <Stack.Screen
            name={Routes.ComponentGallery}
            component={ComponentGalleryScreen}
            options={{ title: 'Components' }}
          />
        </>
      ) : (
        <Stack.Screen
          name={Routes.Login}
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
};

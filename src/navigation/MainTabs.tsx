import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useTranslation } from '@/hooks/useTranslation';
import { HomeScreen } from '@/modules/home/screens/HomeScreen';
import { SettingsScreen } from '@/modules/settings/screens/SettingsScreen';
import { useTheme } from '@/theme';

import { Routes, type MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  [Routes.Home]: 'home-outline',
  [Routes.Settings]: 'settings-outline',
};

export const MainTabs = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name={Routes.Home} component={HomeScreen} options={{ title: t('tabs.home') }} />
      <Tab.Screen
        name={Routes.Settings}
        component={SettingsScreen}
        options={{ title: t('tabs.settings') }}
      />
    </Tab.Navigator>
  );
};

import { StyleSheet, View } from 'react-native';

import { makeStyles, useTheme } from '@/theme';

import { AppText } from './AppText';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error';

export interface IAppBadgeProps {
  label: string | number;
  tone?: BadgeTone;
}

export const AppBadge = ({ label, tone = 'neutral' }: IAppBadgeProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const background = tone === 'neutral' ? colors.surfaceMuted : colors[tone];
  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <AppText variant="label" color={tone === 'neutral' ? 'textPrimary' : 'onPrimary'}>
        {label}
      </AppText>
    </View>
  );
};

const useStyles = makeStyles(({ spacing, radius }) =>
  StyleSheet.create({
    badge: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radius.pill,
    },
  })
);

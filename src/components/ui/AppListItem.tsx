import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { makeStyles } from '@/theme';

import { AppIcon, type IconName } from './AppIcon';
import { AppPressable } from './AppPressable';
import { AppText } from './AppText';
import { AppView } from './AppView';

export interface IAppListItemProps {
  title: string;
  subtitle?: string;
  leftIcon?: IconName;
  left?: ReactNode;
  right?: ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
  destructive?: boolean;
  testID?: string;
}

/** Settings-style row. Pressable when onPress is set. */
export const AppListItem = ({
  title,
  subtitle,
  leftIcon,
  left,
  right,
  onPress,
  showChevron = !!onPress,
  destructive = false,
  testID,
}: IAppListItemProps) => {
  const styles = useStyles();
  const content = (
    <>
      {left ??
        (leftIcon ? (
          <AppIcon name={leftIcon} color={destructive ? 'error' : 'textSecondary'} />
        ) : null)}
      <AppView flex={1} gap="xxs">
        <AppText
          variant="bodyMedium"
          color={destructive ? 'error' : 'textPrimary'}
          numberOfLines={1}
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color="textSecondary" numberOfLines={2}>
            {subtitle}
          </AppText>
        ) : null}
      </AppView>
      {right}
      {showChevron ? <AppIcon name="chevron-forward" size={18} color="textSecondary" /> : null}
    </>
  );

  if (!onPress)
    return (
      <AppView style={styles.row} testID={testID}>
        {content}
      </AppView>
    );
  return (
    <AppPressable
      testID={testID}
      onPress={onPress}
      scaleOnPress={false}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      style={styles.row}
    >
      {content}
    </AppPressable>
  );
};

const useStyles = makeStyles(({ spacing }) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 56,
      paddingVertical: spacing.sm,
    },
  })
);

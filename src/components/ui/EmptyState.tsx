import { AppButton } from './AppButton';
import { AppIcon, type IconName } from './AppIcon';
import { AppText } from './AppText';
import { AppView } from './AppView';

export interface IEmptyStateProps {
  title: string;
  description?: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}

/** "Nothing here yet" state for lists and searches. Not for errors: use ApiRequestFailure. */
export const EmptyState = ({
  title,
  description,
  icon = 'file-tray-outline',
  actionLabel,
  onAction,
}: IEmptyStateProps) => (
  <AppView flex={1} center px="xl" py="xxl" gap="md">
    <AppIcon name={icon} size={48} color="textDisabled" />
    <AppText variant="h3" align="center">
      {title}
    </AppText>
    {description ? (
      <AppText color="textSecondary" align="center">
        {description}
      </AppText>
    ) : null}
    {actionLabel && onAction ? (
      <AppButton title={actionLabel} onPress={onAction} variant="secondary" fullWidth={false} />
    ) : null}
  </AppView>
);

import { type PropsWithChildren } from 'react';

import {
  AppAvatar,
  AppBadge,
  AppBottomSheet,
  AppButton,
  AppCard,
  AppCheckbox,
  AppChip,
  AppDivider,
  AppIcon,
  AppListItem,
  AppLoader,
  AppOtpInput,
  AppScreen,
  AppSearchBar,
  AppSegmentedControl,
  AppSwitch,
  AppText,
  AppTextInput,
  AppView,
  EmptyState,
  LoadingOverlay,
  Skeleton,
} from '@/components/ui';

import { useComponentGallery } from '../hooks/useComponentGallery';

const Section = ({ title, children }: PropsWithChildren<{ title: string }>) => (
  <AppView gap="sm">
    <AppText variant="label" color="textSecondary">
      {title.toUpperCase()}
    </AppText>
    {children}
  </AppView>
);

/** Every shared component in one place. Reachable from Settings in non-production builds. */
export const ComponentGalleryScreen = () => {
  const g = useComponentGallery();

  return (
    <AppScreen scroll edges={['bottom']} testID="component-gallery">
      <AppView gap="xl">
        <Section title="Typography">
          <AppText variant="display">Display</AppText>
          <AppText variant="h1">Heading 1</AppText>
          <AppText variant="h2">Heading 2</AppText>
          <AppText variant="h3">Heading 3</AppText>
          <AppText>Body text</AppText>
          <AppText variant="caption" color="textSecondary">
            Caption text
          </AppText>
        </Section>

        <Section title="Buttons">
          <AppButton title="Primary" onPress={g.toastSuccess} />
          <AppButton title="Secondary" variant="secondary" onPress={g.toastInfo} />
          <AppButton title="Ghost" variant="ghost" onPress={g.toastInfo} />
          <AppButton title="Danger (confirm dialog)" variant="danger" onPress={g.confirmDemo} />
          <AppButton title="Loading" loading onPress={() => {}} />
          <AppButton title="Disabled" disabled onPress={() => {}} />
        </Section>

        <Section title="Feedback">
          <AppView row gap="sm">
            <AppButton
              title="Success"
              variant="secondary"
              fullWidth={false}
              onPress={g.toastSuccess}
            />
            <AppButton title="Error" variant="secondary" fullWidth={false} onPress={g.toastError} />
            <AppButton
              title="Overlay"
              variant="secondary"
              fullWidth={false}
              onPress={g.showOverlay}
            />
          </AppView>
          <AppButton title="Open bottom sheet" variant="secondary" onPress={g.openSheet} />
          <AppView row gap="md" align="center">
            <AppLoader />
            <AppBadge label="Neutral" />
            <AppBadge label="New" tone="primary" />
            <AppBadge label="Paid" tone="success" />
            <AppBadge label="3" tone="error" />
          </AppView>
        </Section>

        <Section title="Inputs">
          <AppTextInput
            label="Name"
            placeholder="Jane Doe"
            value={g.inputValue}
            onChangeText={g.setInputValue}
          />
          <AppTextInput label="With error" value="bad@" error="Enter a valid email address" />
          <AppSearchBar placeholder="Search" onSearch={g.setQuery} />
          {g.query ? <AppText variant="caption">Debounced query: {g.query}</AppText> : null}
          <AppOtpInput value={g.otp} onChange={g.setOtp} autoFocus={false} />
          <AppCheckbox label="I agree to the terms" checked={g.checked} onChange={g.setChecked} />
          <AppView row justify="space-between" align="center">
            <AppText>Switch</AppText>
            <AppSwitch
              value={g.switchOn}
              onValueChange={g.setSwitchOn}
              accessibilityLabel="Demo switch"
            />
          </AppView>
          <AppSegmentedControl
            label="Range"
            value={g.segment}
            onChange={g.setSegment}
            options={[
              { value: 'day', label: 'Day' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
            ]}
          />
          <AppView row gap="sm">
            {['all', 'open', 'closed'].map(c => (
              <AppChip key={c} label={c} selected={g.chip === c} onPress={() => g.setChip(c)} />
            ))}
          </AppView>
        </Section>

        <Section title="Display">
          <AppView row gap="md" align="center">
            <AppAvatar name="Ada Lovelace" />
            <AppAvatar name="Grace Hopper" size={56} />
            <AppIcon name="heart" color="error" size={28} />
            <AppIcon name="star" color="warning" size={28} />
          </AppView>
          <AppCard>
            <AppText variant="h3">Card</AppText>
            <AppText color="textSecondary">Sizes to its content.</AppText>
          </AppCard>
          <AppCard elevated onPress={g.toastInfo} accessibilityLabel="Elevated card">
            <AppText variant="h3">Pressable elevated card</AppText>
          </AppCard>
          <AppView>
            <AppListItem
              title="List item"
              subtitle="With subtitle and chevron"
              leftIcon="person-outline"
              onPress={g.toastInfo}
            />
            <AppDivider />
            <AppListItem
              title="Destructive"
              leftIcon="trash-outline"
              destructive
              onPress={g.confirmDemo}
            />
          </AppView>
        </Section>

        <Section title="Loading & empty">
          <AppView gap="xs">
            <Skeleton height={18} width="70%" />
            <Skeleton height={14} />
            <Skeleton height={14} width="50%" />
          </AppView>
          <EmptyState
            title="No results"
            description="Try a different search."
            actionLabel="Reset"
            onAction={g.toastInfo}
          />
        </Section>
      </AppView>

      <AppBottomSheet ref={g.sheetRef} title="Bottom sheet">
        <AppText color="textSecondary">
          Sizes to its content. Swipe down or tap outside to close.
        </AppText>
        <AppButton title="Close" onPress={g.closeSheet} />
      </AppBottomSheet>
      <LoadingOverlay visible={g.isOverlayVisible} message="Please wait…" />
    </AppScreen>
  );
};

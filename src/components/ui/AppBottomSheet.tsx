import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';
import { forwardRef, useCallback, type PropsWithChildren } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { makeStyles, useTheme } from '@/theme';

import { AppText } from './AppText';

export interface IAppBottomSheetProps
  extends PropsWithChildren,
    Omit<BottomSheetModalProps, 'children'> {
  title?: string;
}

/**
 * The only bottom sheet. Sizes to content by default.
 * const ref = useRef<BottomSheetModal>(null); ref.current?.present(); ref.current?.dismiss();
 */
export const AppBottomSheet = forwardRef<BottomSheetModal, IAppBottomSheetProps>(
  ({ title, children, enableDynamicSizing = true, ...rest }, ref) => {
    const styles = useStyles();
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          pressBehavior="close"
        />
      ),
      []
    );

    return (
      <BottomSheetModal
        ref={ref}
        enableDynamicSizing={enableDynamicSizing}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: colors.background }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
        {...rest}
      >
        <BottomSheetView style={[styles.content, { paddingBottom: insets.bottom + 16 }]}>
          {title ? (
            <AppText variant="h2" accessibilityRole="header">
              {title}
            </AppText>
          ) : null}
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
AppBottomSheet.displayName = 'AppBottomSheet';

const useStyles = makeStyles(({ spacing }) =>
  StyleSheet.create({
    content: { gap: spacing.lg, paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  })
);

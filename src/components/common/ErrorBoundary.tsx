import { Component, type ErrorInfo, type PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { logger } from '@/core/logger/logger';

import { AppButton, AppText } from '../ui';

interface IState {
  error: Error | null;
}

/**
 * Last line of defence for render crashes. Logs to the logger (wire Crashlytics/Sentry there)
 * and offers a reset instead of a white screen. Uses no theme/i18n context on purpose:
 * those providers may be what crashed.
 */
export class ErrorBoundary extends Component<PropsWithChildren, IState> {
  override state: IState = { error: null };

  static getDerivedStateFromError(error: Error): IState {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('Unhandled render error', { error, componentStack: info.componentStack });
  }

  private reset = () => this.setState({ error: null });

  override render() {
    if (!this.state.error) return this.props.children;
    return (
      <View style={styles.root}>
        <AppText variant="h2" align="center">
          Something went wrong
        </AppText>
        {__DEV__ ? (
          <AppText variant="caption" color="error" align="center">
            {this.state.error.message}
          </AppText>
        ) : null}
        <AppButton title="Try again" onPress={this.reset} fullWidth={false} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
});

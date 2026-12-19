import { analytics } from '@/core/analytics/analytics';
import { EVENTS } from '@/core/analytics/events';

/** All auth events. Called from hooks only, never from components. */
class AuthAnalyticsClass {
  loginViewed = () => analytics.track(EVENTS.auth.LOGIN_VIEWED);
  loginSubmitted = () => analytics.track(EVENTS.auth.LOGIN_SUBMITTED);
  loginSucceeded = () => analytics.track(EVENTS.auth.LOGIN_SUCCEEDED);
  loginFailed = (reason: string) => analytics.track(EVENTS.auth.LOGIN_FAILED, { reason });
  loggedOut = () => analytics.track(EVENTS.auth.LOGGED_OUT);
}

export const AuthAnalytics = new AuthAnalyticsClass();

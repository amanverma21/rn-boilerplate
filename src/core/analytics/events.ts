/**
 * Every analytics event name lives here. Feature analytics classes reference these;
 * never inline event strings. Group key: camelCase; values: snake_case.
 */
export const EVENTS = {
  auth: {
    LOGIN_VIEWED: 'auth_login_viewed',
    LOGIN_SUBMITTED: 'auth_login_submitted',
    LOGIN_SUCCEEDED: 'auth_login_succeeded',
    LOGIN_FAILED: 'auth_login_failed',
    LOGGED_OUT: 'auth_logged_out',
  },
  home: {
    VIEWED: 'home_viewed',
    POST_CLICKED: 'home_post_clicked',
    REFRESHED: 'home_refreshed',
  },
  settings: {
    THEME_CHANGED: 'settings_theme_changed',
    LANGUAGE_CHANGED: 'settings_language_changed',
  },
} as const;

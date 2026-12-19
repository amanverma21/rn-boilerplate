import { analytics } from '@/core/analytics/analytics';
import { EVENTS } from '@/core/analytics/events';

class HomeAnalyticsClass {
  viewed = () => analytics.track(EVENTS.home.VIEWED);
  refreshed = () => analytics.track(EVENTS.home.REFRESHED);
  postClicked = (postId: number) => analytics.track(EVENTS.home.POST_CLICKED, { postId });
}

export const HomeAnalytics = new HomeAnalyticsClass();

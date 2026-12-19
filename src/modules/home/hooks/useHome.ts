import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';

import { queryKeys } from '@/core/query/queryClient';
import { Routes } from '@/navigation/types';
import { useAuthStore } from '@/stores/authStore';

import { HomeAnalytics } from '../analytics/HomeAnalytics';
import { type IPost } from '../models/home.interface';
import { fetchPostsAsync } from '../services/home.service';

export const useHome = () => {
  const navigation = useNavigation();
  const userName = useAuthStore(s => s.user?.name ?? '');
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);

  const { data, isPending, error, refetch } = useQuery({
    queryKey: queryKeys.home.posts(),
    queryFn: ({ signal }) => fetchPostsAsync(signal),
  });

  useEffect(() => {
    HomeAnalytics.viewed();
  }, []);

  const onRefresh = useCallback(async () => {
    HomeAnalytics.refreshed();
    setIsPullRefreshing(true);
    await refetch();
    setIsPullRefreshing(false);
  }, [refetch]);

  const onPostPress = useCallback(
    (post: IPost) => {
      HomeAnalytics.postClicked(post.id);
      navigation.navigate(Routes.PostDetail, { postId: post.id, title: post.title });
    },
    [navigation]
  );

  return {
    userName,
    posts: data,
    isPending,
    error,
    retry: refetch,
    isPullRefreshing,
    onRefresh,
    onPostPress,
  };
};

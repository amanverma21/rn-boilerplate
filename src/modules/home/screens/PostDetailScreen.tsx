import { ApiRequestBoundary } from '@/components/common';
import { AppScreen, AppText, AppView, Skeleton } from '@/components/ui';
import { type RootStackScreenProps } from '@/navigation/types';

import { usePostDetail } from '../hooks/usePostDetail';

export const PostDetailScreen = ({ route }: RootStackScreenProps<'PostDetail'>) => {
  const { post, isPending, error, retry } = usePostDetail(route.params.postId);

  return (
    <AppScreen scroll edges={['bottom']}>
      <ApiRequestBoundary
        data={post}
        isPending={isPending}
        error={error}
        onRetry={retry}
        skeleton={
          <AppView gap="sm">
            <Skeleton height={28} width="90%" />
            <Skeleton height={16} />
            <Skeleton height={16} />
            <Skeleton height={16} width="70%" />
          </AppView>
        }
      >
        {data => (
          <AppView gap="md">
            <AppText variant="h1">{data.title}</AppText>
            <AppText>{data.body}</AppText>
          </AppView>
        )}
      </ApiRequestBoundary>
    </AppScreen>
  );
};

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/core/query/queryClient';

import { fetchPostAsync } from '../services/home.service';

export const usePostDetail = (postId: number) => {
  const query = useQuery({
    queryKey: [...queryKeys.home.posts(), postId],
    queryFn: ({ signal }) => fetchPostAsync(postId, signal),
  });

  return {
    post: query.data,
    isPending: query.isPending,
    error: query.error,
    retry: query.refetch,
  };
};

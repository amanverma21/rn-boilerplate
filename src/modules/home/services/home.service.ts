import { http } from '@/core/api';

import { type IPost } from '../models/home.interface';

export const fetchPostsAsync = (signal?: AbortSignal) =>
  http.get<IPost[]>('/posts', { params: { _limit: 20 }, signal });

export const fetchPostAsync = (id: number, signal?: AbortSignal) =>
  http.get<IPost>(`/posts/${id}`, { signal });

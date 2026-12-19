import { AppView, Skeleton } from '@/components/ui';

const ROWS = [0, 1, 2, 3, 4];

/** Mirrors the PostCard layout so the screen doesn't jump when data arrives. */
export const HomeSkeleton = () => (
  <AppView gap="md" py="lg" testID="home-skeleton">
    {ROWS.map(row => (
      <AppView key={row} gap="xs" p="lg">
        <Skeleton height={18} width="80%" />
        <Skeleton height={14} />
        <Skeleton height={14} width="60%" />
      </AppView>
    ))}
  </AppView>
);

import { memo } from 'react';
import { StyleSheet } from 'react-native';

import { AppPressable, AppText } from '@/components/ui';
import { makeStyles } from '@/theme';

import { type IPost } from '../../models/home.interface';

interface IPostCardProps {
  post: IPost;
  onPress: (post: IPost) => void;
}

export const PostCard = memo(({ post, onPress }: IPostCardProps) => {
  const styles = useStyles();
  return (
    <AppPressable
      style={styles.card}
      onPress={() => onPress(post)}
      accessibilityLabel={post.title}
      testID={`post-card-${post.id}`}
    >
      <AppText variant="h3" numberOfLines={2}>
        {post.title}
      </AppText>
      <AppText variant="caption" color="textSecondary" numberOfLines={2}>
        {post.body}
      </AppText>
    </AppPressable>
  );
});
PostCard.displayName = 'PostCard';

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    card: {
      gap: spacing.xs,
      padding: spacing.lg,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
    },
  })
);

import { FlatList, RefreshControl, StyleSheet } from 'react-native';

import { ApiRequestBoundary } from '@/components/common';
import { AppScreen, AppText, AppView } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';
import { makeStyles, useTheme } from '@/theme';

import { HomeSkeleton } from '../components/homeSkeleton/HomeSkeleton';
import { PostCard } from '../components/postCard/PostCard';
import { useHome } from '../hooks/useHome';

export const HomeScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const styles = useStyles();
  const { userName, posts, isPending, error, retry, isPullRefreshing, onRefresh, onPostPress } =
    useHome();

  return (
    <AppScreen edges={[]} padded={false} testID="home-screen">
      <ApiRequestBoundary
        data={posts}
        isPending={isPending}
        error={error}
        onRetry={retry}
        skeleton={<HomeSkeleton />}
      >
        {data => (
          <FlatList
            data={data}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => <PostCard post={item} onPress={onPostPress} />}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <AppText variant="h1">{t('home.greeting', { name: userName })}</AppText>
            }
            ListEmptyComponent={
              <AppView center py="xxl">
                <AppText color="textSecondary">{t('home.empty')}</AppText>
              </AppView>
            }
            refreshControl={
              <RefreshControl
                refreshing={isPullRefreshing}
                onRefresh={onRefresh}
                tintColor={colors.primary}
              />
            }
          />
        )}
      </ApiRequestBoundary>
    </AppScreen>
  );
};

const useStyles = makeStyles(({ spacing }) =>
  StyleSheet.create({
    list: { gap: spacing.md, padding: spacing.lg },
  })
);

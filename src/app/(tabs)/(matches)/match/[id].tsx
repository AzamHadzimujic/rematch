import { useCallback, useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';
import { Link, Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Match } from '@/types';
import EmptyState from '@/components/EmptyState';
import MatchDetails from '@/components/MatchDetails';
import { getMatch } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { formatDate } from '@/utils/format';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  const [match, setMatch] = useState<Match | undefined>(() => getMatch(id));

  useFocusEffect(
    useCallback(() => {
      setMatch(getMatch(id));
    }, [id]),
  );

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  if (!match) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState title="Match not found" message="This match does not exist." />
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `${match.result ? 'Win' : 'Loss'} · ${formatDate(match.date)}`,
          headerRight: () => (
            <Link
              href={{ pathname: '/edit-match/[id]', params: { id: match.id } }}
              style={{ color: theme.primary, fontSize: 16 }}
            >
              Edit
            </Link>
          ),
        }}
      />
      <ScrollView
        contentContainerStyle={{
          padding: Spacing.md,
          paddingBottom: Spacing.md + insets.bottom,
        }}
      >
        <MatchDetails match={match} />

        <Pressable
          onPress={goBack}
          accessibilityRole="button"
          style={{
            alignSelf: 'center',
            marginTop: Spacing.lg,
            paddingHorizontal: Spacing.lg,
            paddingVertical: Spacing.sm,
            borderRadius: Radius.pill,
            backgroundColor: theme.primary,
          }}
        >
          <Text style={{ color: theme.onPrimary, fontSize: FontSize.body, fontWeight: '700' }}>
            Back to the list
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}
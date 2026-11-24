import { ScrollView } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import MatchDetails from '@/components/MatchDetails';
import { getMatch } from '@/data/api';
import { formatDate } from '@/utils/format';
import { Spacing } from '@/constants/theme';

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const match = getMatch(id);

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
        options={{ title: `${match.result ? 'Win' : 'Loss'} · ${formatDate(match.date)}` }}
      />
      <ScrollView
        contentContainerStyle={{
          padding: Spacing.md,
          paddingBottom: Spacing.md + insets.bottom,
        }}
      >
        <MatchDetails match={match} />
      </ScrollView>
    </>
  );
}
import { Text } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import { getMatch } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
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
    <Text style={{ color: theme.text, padding: Spacing.md }}>
      {match.result ? 'Win' : 'Loss'} on {match.date}
    </Text>
  );
}
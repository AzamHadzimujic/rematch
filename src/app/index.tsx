import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Match } from '@/types';
import MatchCard from '@/components/MatchCard';
import EmptyState from '@/components/EmptyState';
import { fetchMatches } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

type Status = 'loading' | 'error' | 'ready';

function SummaryBox({ value, label }: { value: string; label: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.boxValue, { color: theme.text }]} numberOfLines={1}>
        {value}
      </Text>
      <Text style={[styles.boxLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

function SummaryRow({ matches }: { matches: Match[] }) {
  const total = matches.length;
  const wins = matches.filter((m) => m.result).length;
  const winRate = total ? Math.round((wins / total) * 100) : 0;
  const minutes = Math.round(matches.reduce((sum, m) => sum + m.duration, 0) / 60);

  return (
    <View style={styles.summaryRow}>
      <SummaryBox value={String(total)} label="matches" />
      <SummaryBox value={`${winRate}%`} label="win rate" />
      <SummaryBox value={`${minutes} min`} label="time played" />
    </View>
  );
}

export default function Home() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [matches, setMatches] = useState<Match[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetchMatches()
      .then((data) => {
        if (!ignore) {
          setMatches(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setAttempt((a) => a + 1);
  }
  async function refresh() {
    setRefreshing(true);
    try {
      setMatches(await fetchMatches());
    } catch {
    } finally {
    setRefreshing(false);
    }
  }

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={[styles.errorText, { color: theme.text }]}>Could not load matches</Text>
        <Pressable
          onPress={retry}
          accessibilityRole="button"
          style={[styles.retryButton, { backgroundColor: theme.primary }]}
        >
          <Text style={{ color: theme.onPrimary, fontWeight: '700' }}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      key={columns}
      data={matches}
      keyExtractor={(match) => match.id}
      renderItem={({ item }) => <MatchCard match={item} style={{ width: cardWidth }} />}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      ListHeaderComponent={<SummaryRow matches={matches} />}
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListEmptyComponent={
        <EmptyState title="No matches yet" message="Your matches will appear here." />
      }
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      refreshing={refreshing}
      onRefresh={refresh}
      contentContainerStyle={{
        flexGrow: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  errorText: { fontSize: FontSize.title, fontWeight: '700' },
  retryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  summaryRow: { flexDirection: 'row', gap: Spacing.sm },
  box: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  boxValue: { fontSize: FontSize.title, fontWeight: '700' },
  boxLabel: { fontSize: FontSize.small },
});
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Difficulty, Match } from '@/types';
import MatchCard from '@/components/MatchCard';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import { fetchMatches } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

type Status = 'loading' | 'error' | 'ready';
type Filter = 'all' | Difficulty;
type Sort = 'default' | 'newest' | 'longest';

const FILTERS: Filter[] = ['all', 'easy', 'medium', 'hard'];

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
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [matches, setMatches] = useState<Match[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('default');

  useFocusEffect(
    useCallback(() => {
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
    }, [attempt]),
  );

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

  function confirmDelete(match: Match) {
    Alert.alert('Delete match?', `The ${match.date} match will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setMatches((list) => list.filter((m) => m.id !== match.id)),
      },
    ]);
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

  const filtered = filter === 'all' ? matches : matches.filter((m) => m.difficulty === filter);
  const visible = [...filtered];
  if (sort === 'newest') visible.sort((a, b) => b.date.localeCompare(a.date));
  if (sort === 'longest') visible.sort((a, b) => b.duration - a.duration);

  const header = (
    <View style={styles.headerBox}>
      <SummaryRow matches={matches} />
      <View style={styles.chipRow}>
        {FILTERS.map((f) => (
          <FilterChip
            key={f}
            label={f === 'all' ? 'All' : f}
            selected={filter === f}
            onPress={() => setFilter(f)}
          />
        ))}
      </View>
      <View style={styles.chipRow}>
        <FilterChip
          label="Newest"
          selected={sort === 'newest'}
          onPress={() => setSort(sort === 'newest' ? 'default' : 'newest')}
        />
        <FilterChip
          label="Longest"
          selected={sort === 'longest'}
          onPress={() => setSort(sort === 'longest' ? 'default' : 'longest')}
        />
      </View>
    </View>
  );

  return (
    <FlatList
      key={columns}
      data={visible}
      keyExtractor={(match) => match.id}
      renderItem={({ item }) => (
        <MatchCard
          match={item}
          style={{ width: cardWidth }}
          onPress={() => router.push(`/match/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      ListHeaderComponent={header}
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListEmptyComponent={
        <EmptyState
          title={filter === 'all' ? 'No matches yet' : `No ${filter} matches`}
          message={
            filter === 'all' ? 'Your matches will appear here.' : 'Choose another difficulty.'
          }
        />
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
  headerBox: { gap: Spacing.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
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
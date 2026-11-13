import { FlatList, Text, View, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Match } from '@/types';
import MatchCard from '@/components/MatchCard';
import EmptyState from '@/components/EmptyState';
import { matches } from '@/data/matches';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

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
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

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
      contentContainerStyle={{
        flexGrow: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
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
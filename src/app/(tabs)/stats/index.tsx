import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Match } from '@/types';
import { matches } from '@/data/matches';
import { useTheme } from '@/hooks/use-theme';
import { formatDate, formatDuration } from '@/utils/format';
import { FontSize, Radius, Spacing } from '@/constants/theme';

function StatRow({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.row, { borderBottomColor: theme.border }]}>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // calculated during render, not in state
  const total = matches.length;
  const wins = matches.filter((m) => m.result).length;
  const losses = total - wins;
  const winRate = total ? Math.round((wins / total) * 100) : 0;
  const minutes = Math.round(matches.reduce((sum, m) => sum + m.duration, 0) / 60);
  const longest = matches.reduce<Match | undefined>(
    (best, m) => (!best || m.duration > best.duration ? m : best),
    undefined,
  );

  return (
    <ScrollView
      contentContainerStyle={{
        padding: Spacing.md,
        gap: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    >
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.heading, { color: theme.text }]}>Totals</Text>
        <StatRow label="Matches" value={String(total)} />
        <StatRow label="Wins" value={String(wins)} />
        <StatRow label="Losses" value={String(losses)} />
        <StatRow label="Win rate" value={`${winRate}%`} />
        <StatRow label="Time played" value={`${minutes} min`} />
      </View>

      {longest ? (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.heading, { color: theme.text }]}>Longest match</Text>
          <StatRow label="Result" value={longest.result ? 'Win' : 'Loss'} />
          <StatRow label="Date" value={formatDate(longest.date)} />
          <StatRow label="Duration" value={formatDuration(longest.duration)} />
          <Link href={`/match/${longest.id}`} style={[styles.link, { color: theme.primary }]}>
            Open match
          </Link>
        </View>
      ) : (
        <Text style={{ color: theme.muted, fontSize: FontSize.body }}>No matches yet.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, gap: Spacing.sm },
  heading: { fontSize: FontSize.title, fontWeight: '700' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
  },
  label: { fontSize: FontSize.body },
  value: { fontSize: FontSize.body },
  link: { fontSize: FontSize.body, fontWeight: '600', marginTop: Spacing.xs },
});
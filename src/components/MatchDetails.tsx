import { StyleSheet, Text, View } from 'react-native';
import type { Match } from '@/types';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { formatDate, formatDuration } from '@/utils/format';

function StatBox({ value, label }: { value: string; label: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.boxValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.boxLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

export default function MatchDetails({ match }: { match: Match }) {
  const theme = useTheme();

  return (
    <View style={styles.wrapper}>
      <View style={[styles.photo, { backgroundColor: theme.border }]}>
        <Text style={{ color: theme.muted, fontSize: FontSize.small }}>Screenshot</Text>
      </View>
      <Text style={[styles.title, { color: match.result ? theme.win : theme.loss }]}>
        {match.result ? 'Win' : 'Loss'}
      </Text>
      <View style={styles.statRow}>
        <StatBox value={formatDuration(match.duration)} label="duration" />
        <StatBox value={match.difficulty} label="difficulty" />
        <StatBox value={formatDate(match.date)} label="date" />
      </View>
      <Text style={[styles.heading, { color: theme.text }]}>Notes</Text>
      <Text style={{ color: match.notes ? theme.text : theme.muted, fontSize: FontSize.body }}>
        {match.notes || 'No notes for this match.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: Spacing.md },
  photo: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: FontSize.hero, fontWeight: '700' },
  statRow: { flexDirection: 'row', gap: Spacing.sm },
  box: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  boxValue: { fontSize: FontSize.body, fontWeight: '700', textAlign: 'center' },
  boxLabel: { fontSize: FontSize.small },
  heading: { fontSize: FontSize.title, fontWeight: '700' },
});
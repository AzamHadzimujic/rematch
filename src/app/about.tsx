import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Spacing } from '@/constants/theme';

export default function AboutScreen() {
  const theme = useTheme();
  return (
    <View style={styles.box}>
      <Text style={[styles.title, { color: theme.text }]}>Rematch</Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Rematch is a personal journal for ranked games and sessions.
        Players save each match with the game result, a screenshot and notes on what went well or wrong, then look back at their progress and recurring mistakes. 
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: Spacing.md, gap: Spacing.sm },
  title: { fontSize: FontSize.hero, fontWeight: '700' },
  text: { fontSize: FontSize.body },
});
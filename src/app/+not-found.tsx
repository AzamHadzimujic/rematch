import { StyleSheet, Text, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Spacing } from '@/constants/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  return (
    <>
      <Stack.Screen options={{ title: 'Oops' }} />
      <View style={styles.box}>
        <Text style={[styles.title, { color: theme.text }]}>Page not found</Text>
        <Text style={{ color: theme.muted, fontSize: FontSize.body }}>
          This screen does not exist.
        </Text>
        <Link href="/" replace style={{ color: theme.primary, fontSize: FontSize.body }}>
          Go to the list
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, padding: Spacing.lg },
  title: { fontSize: FontSize.title, fontWeight: '700' },
});
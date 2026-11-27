import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function NewMatchScreen() {
  const router = useRouter();
  const theme = useTheme();

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'New match',
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <View style={styles.box}>
        <Text style={{ color: theme.text, fontSize: FontSize.body }}>
          The form to add a match comes in Week 9.
        </Text>
        <Pressable
          onPress={close}
          accessibilityRole="button"
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          <Text style={{ color: theme.onPrimary, fontSize: FontSize.body, fontWeight: '700' }}>
            Done
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md, padding: Spacing.lg },
  button: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: Radius.pill },
});
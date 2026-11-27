import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
export const unstable_settings = { initialRouteName: 'index' };

export default function MatchesLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'My matches',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: Spacing.md }}>
                <Link href="/new-match" style={{ color: theme.primary, fontSize: 16 }}>
                Add
              </Link>
              <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
                About
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="match/[id]" options={{ title: '' }} />
    </Stack>
  );
}
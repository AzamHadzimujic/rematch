/*
  Navigator tree

  Root Stack (src/app/_layout.tsx)
  ├── (tabs)            Tabs (src/app/(tabs)/_layout.tsx), header hidden
  │   ├── (matches)     Stack: Matches tab
  │   │   ├── index         -> /            match list
  │   │   └── match/[id]    -> /match/4     match details
  │   └── stats         Stack: Stats tab
  │       └── index         -> /stats       totals and longest match
  ├── about             -> /about           covers the tabs
  ├── new-match         -> /new-match       modal, covers the tabs
  └── +not-found
*/

import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'My matches',
            headerRight: () => (
              <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
                About
              </Link>
            ),
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="match/[id]" options={{ title: '' }} />
      </Stack>
      
    </>
  );
}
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
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHeaderOptions } from '@/hooks/use-header-options';

export const unstable_settings = { initialRouteName: '(tabs)' };

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="new-match" options={{ presentation: 'modal', title: 'New match' }} />
        <Stack.Screen
          name="edit-match/[id]"
          options={{ presentation: 'modal', title: 'Edit match' }}
        />
      </Stack>
    </>
  );
}
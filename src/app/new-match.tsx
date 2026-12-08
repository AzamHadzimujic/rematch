import { Pressable, Text } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import MatchForm from '@/components/MatchForm';
import { saveMatch } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { emptyValues } from '@/utils/validate';
import { FontSize } from '@/constants/theme';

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
      <MatchForm
        initialValues={emptyValues()}
        submitLabel="Save"
        onSubmit={async (data) => {
          await saveMatch(data);
          close();
        }}
      />
    </>
  );
}
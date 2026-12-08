import { Pressable, Text } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import MatchForm from '@/components/MatchForm';
import { getMatch, updateMatch } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { matchToValues } from '@/utils/validate';
import { FontSize } from '@/constants/theme';

export default function EditMatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const match = getMatch(id);

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Edit match',
          headerLeft: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button">
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      {match ? (
        <MatchForm
          initialValues={matchToValues(match)}
          submitLabel="Save changes"
          onSubmit={async (data) => {
            await updateMatch(match.id, data);
            close();
          }}
        />
      ) : (
        <EmptyState title="Match not found" message="This match does not exist." />
      )}
    </>
  );
}
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import type { MatchFormValues } from '@/types';
import FormField, { TextInputInstance } from '@/components/FormField';
import { useTheme } from '@/hooks/use-theme';
import { today } from '@/utils/format';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function NewMatchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const durationRef = useRef<TextInputInstance>(null);

  const [values, setValues] = useState<MatchFormValues>({
    date: today(),
    duration: '',
    result: null,
    difficulty: null,
    addNotes: false,
    notes: '',
  });

  function set<K extends keyof MatchFormValues>(key: K, value: MatchFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  function save() {
    console.log(values);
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
      <View style={styles.form}>
        <FormField
          label="Date"
          value={values.date}
          onChangeText={(t) => set('date', t)}
          placeholder="2026-10-12"
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => durationRef.current?.focus()}
        />
        <FormField
          ref={durationRef}
          label="Duration (minutes)"
          value={values.duration}
          onChangeText={(t) => set('duration', t)}
          placeholder="12,5"
          keyboardType="decimal-pad"
          returnKeyType="done"
        />
        <FormField
          label="Notes"
          value={values.notes}
          onChangeText={(t) => set('notes', t)}
          autoCapitalize="sentences"
          multiline
          style={{ minHeight: 96, textAlignVertical: 'top' }}
        />
        <Pressable
          onPress={save}
          accessibilityRole="button"
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          <Text style={{ color: theme.onPrimary, fontSize: FontSize.body, fontWeight: '700' }}>
            Save
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  form: { padding: Spacing.md, gap: Spacing.md },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
});
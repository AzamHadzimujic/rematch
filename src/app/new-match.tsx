import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Difficulty, MatchFormValues } from '@/types';
import FormField, { TextInputInstance } from '@/components/FormField';
import FilterChip from '@/components/FilterChip';
import { saveMatch } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { today } from '@/utils/format';
import { parseNumber, validate, type FormErrors } from '@/utils/validate';
import { FontSize, Radius, Spacing } from '@/constants/theme';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export default function NewMatchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const durationRef = useRef<TextInputInstance>(null);

  const [values, setValues] = useState<MatchFormValues>({
    date: today(),
    duration: '',
    result: null,
    difficulty: null,
    addNotes: false,
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const errors = validate(values);
  const shown: FormErrors = submitted ? errors : {};

  function set<K extends keyof MatchFormValues>(key: K, value: MatchFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  async function save() {
    if (saving) return;
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    if (values.result === null || values.difficulty === null) return;

    setSaving(true);
    try {
      await saveMatch({
        date: values.date.trim(),
        duration: Math.round(parseNumber(values.duration) * 60),
        result: values.result === 'win',
        difficulty: values.difficulty,
        notes: values.addNotes ? values.notes.trim() : '',
      });
      close();
    } catch {
      setSaving(false);
    }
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
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[styles.form, { paddingBottom: Spacing.md + insets.bottom }]}
        >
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
            error={shown.date}
          />
          <FormField
            ref={durationRef}
            label="Duration (minutes)"
            value={values.duration}
            onChangeText={(t) => set('duration', t)}
            placeholder="12,5"
            keyboardType="decimal-pad"
            returnKeyType="done"
            error={shown.duration}
          />

          <View style={styles.group}>
            <Text style={[styles.label, { color: theme.text }]}>Result</Text>
            <View style={styles.chipRow}>
              <FilterChip
                label="Win"
                selected={values.result === 'win'}
                onPress={() => set('result', 'win')}
              />
              <FilterChip
                label="Loss"
                selected={values.result === 'loss'}
                onPress={() => set('result', 'loss')}
              />
            </View>
            {shown.result ? (
              <Text style={[styles.error, { color: theme.danger }]}>{shown.result}</Text>
            ) : null}
          </View>

          <View style={styles.group}>
            <Text style={[styles.label, { color: theme.text }]}>Difficulty</Text>
            <View style={styles.chipRow}>
              {DIFFICULTIES.map((d) => (
                <FilterChip
                  key={d}
                  label={d}
                  selected={values.difficulty === d}
                  onPress={() => set('difficulty', d)}
                />
              ))}
            </View>
            {shown.difficulty ? (
              <Text style={[styles.error, { color: theme.danger }]}>{shown.difficulty}</Text>
            ) : null}
          </View>

          <View style={styles.switchRow}>
            <Text style={[styles.label, { color: theme.text }]}>Add notes</Text>
            <Switch
              value={values.addNotes}
              onValueChange={(v) => set('addNotes', v)}
              trackColor={{ true: theme.primary }}
              accessibilityLabel="Add notes"
            />
          </View>

          {values.addNotes ? (
            <FormField
              label="Notes"
              value={values.notes}
              onChangeText={(t) => set('notes', t)}
              autoCapitalize="sentences"
              multiline
              style={{ minHeight: 96, textAlignVertical: 'top' }}
              error={shown.notes}
            />
          ) : null}

          <Pressable
            onPress={save}
            disabled={saving}
            accessibilityRole="button"
            style={[styles.button, { backgroundColor: theme.primary }]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={{ color: theme.onPrimary, fontSize: FontSize.body, fontWeight: '700' }}>
                Save
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  form: { padding: Spacing.md, gap: Spacing.md },
  group: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: '600' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  error: { fontSize: FontSize.small },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
});
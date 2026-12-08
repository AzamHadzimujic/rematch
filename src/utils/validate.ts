import type { Match, MatchFormValues } from '@/types';
import { today } from '@/utils/format';

export type FormErrors = Partial<Record<keyof MatchFormValues, string>>;

export function parseNumber(text: string) {
  return Number(text.trim().replace(',', '.'));
}

function isRealDate(text: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function validate(values: MatchFormValues, todayDate = today()): FormErrors {
  const errors: FormErrors = {};

  const date = values.date.trim();
  if (!date) errors.date = 'Enter the date.';
  else if (!isRealDate(date)) errors.date = 'Use a real date like 2026-10-12.';
  else if (date > todayDate) errors.date = 'The date cannot be in the future.';

  const duration = values.duration.trim();
  if (!duration) {
    errors.duration = 'Enter the duration in minutes.';
  } else {
    const minutes = parseNumber(duration);
    if (Number.isNaN(minutes)) errors.duration = 'Enter a number, like 11,5.';
    else if (minutes <= 0) errors.duration = 'The duration must be more than 0.';
  }

  if (values.result === null) errors.result = 'Choose Win or Loss.';
  if (values.difficulty === null) errors.difficulty = 'Choose a difficulty.';
  if (values.addNotes && !values.notes.trim()) {
    errors.notes = 'Write a note or turn notes off.';
  }

  return errors;
}

export function emptyValues(): MatchFormValues {
  return {
    date: today(),
    duration: '',
    result: null,
    difficulty: null,
    addNotes: false,
    notes: '',
  };
}

export function matchToValues(match: Match): MatchFormValues {
  return {
    date: match.date,
    duration: String(Math.round((match.duration / 60) * 100) / 100),
    result: match.result ? 'win' : 'loss',
    difficulty: match.difficulty,
    addNotes: match.notes !== '',
    notes: match.notes,
  };
}
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Match = {
id: string;
result: boolean;
duration: number; // in seconds
date: string; // '2026-10-12'
difficulty: Difficulty;
notes : string;
};
export type MatchFormValues = {
  date: string;
  duration: string; // minutes, as typed
  result: 'win' | 'loss' | null;
  difficulty: Difficulty | null;
  addNotes: boolean;
  notes: string;
};
import type { Match } from '@/types';
import { matches } from './matches';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMatches(options: { fail?: boolean } = {}): Promise<Match[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load matches');
  return matches;
}
export function getMatch(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}
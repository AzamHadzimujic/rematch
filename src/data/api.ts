import type { Match } from '@/types';
import { matches } from './matches';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMatches(options: { fail?: boolean } = {}): Promise<Match[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load matches');
  return [...matches];
}

export function getMatch(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}

export async function saveMatch(data: Omit<Match, 'id'>): Promise<Match> {
  await wait(600);
  const match: Match = { ...data, id: String(Date.now()) };
  matches.unshift(match);
  return match;
}

export async function updateMatch(id: string, data: Omit<Match, 'id'>): Promise<Match> {
  await wait(600);
  const index = matches.findIndex((m) => m.id === id);
  if (index === -1) throw new Error('Match not found');
  const updated: Match = { ...data, id };
  matches[index] = updated;
  return updated;
}
import type { Case } from "./case-types";
import type { DetectiveProgress } from "./case-storage";

export const divisions = [
  { name: "Rookie", threshold: 0, accent: "#5f7fa4" },
  { name: "Challenger", threshold: 500, accent: "#42a5f5" },
  { name: "Specialist", threshold: 1200, accent: "#8b7cff" },
  { name: "Expert", threshold: 2100, accent: "#d69e38" },
  { name: "Master", threshold: 2900, accent: "#38b26d" },
] as const;

export type Division = (typeof divisions)[number];

export function localDateKey(date = new Date()) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export function seededIndex(seed: string, length: number) {
  if (!length) return 0;
  let value = 0;
  for (const character of seed) value = (value * 31 + character.charCodeAt(0)) >>> 0;
  return value % length;
}

function pick(candidates: Case[], seed: string, chosen: Set<string>) {
  const available = candidates.filter((item) => !chosen.has(item.id));
  if (!available.length) return undefined;
  return available[seededIndex(seed, available.length)];
}

export function buildDailyWorkout(progress: DetectiveProgress, challenges: Case[], date = localDateKey()) {
  const chosen = new Set<string>();
  const unfinished = challenges.filter((item) => !progress.results[item.id]);
  const weak = challenges.filter((item) => progress.weakPatterns.includes(item.patternId));
  const review = challenges
    .filter((item) => progress.results[item.id])
    .sort((left, right) => (progress.results[left.id].completedAt).localeCompare(progress.results[right.id].completedAt));
  const all = [...challenges];
  const pools = [unfinished, weak, review];
  const ids = pools.map((pool, index) => {
    const item = pick(pool, `${date}:${index}`, chosen) ?? pick(all, `${date}:fallback:${index}`, chosen);
    if (item) chosen.add(item.id);
    return item?.id;
  }).filter((id): id is string => Boolean(id));
  return { date, challengeIds: ids, completedIds: [] };
}

export function ensureDailyWorkout(progress: DetectiveProgress, challenges: Case[], date = localDateKey()) {
  if (!progress.dailyWorkout || progress.dailyWorkout.date !== date) progress.dailyWorkout = buildDailyWorkout(progress, challenges, date);
  return progress.dailyWorkout;
}

export function leaguePoints(progress: DetectiveProgress) {
  const theory = Object.values(progress.results).reduce((total, result) => total + result.total, 0);
  const mastery = Object.values(progress.code).reduce((total, result) => total + (result.masteryBonus ?? 0), 0);
  return theory + mastery;
}

export function getDivision(points: number): { current: Division; next?: Division; progress: number } {
  const currentIndex = divisions.reduce((index, division, candidate) => points >= division.threshold ? candidate : index, 0);
  const current = divisions[currentIndex];
  const next = divisions[currentIndex + 1];
  const progress = next ? Math.min(100, Math.round(((points - current.threshold) / (next.threshold - current.threshold)) * 100)) : 100;
  return { current, next, progress };
}

export function getPatternBadges(progress: DetectiveProgress, challenges: Case[]) {
  return [...new Set(challenges.map((item) => item.patternId))].flatMap((patternId) => {
    const patternChallenges = challenges.filter((item) => item.patternId === patternId);
    const results = patternChallenges
      .filter((item) => progress.code[item.id]?.masteredAt)
      .map((item) => progress.results[item.id])
      .filter(Boolean);
    const total = patternChallenges.length;
    if (results.length !== total) return [];
    const average = results.reduce((sum, result) => sum + result.total, 0) / results.length;
    return [{ patternId, elite: average >= 85, average: Math.round(average) }];
  });
}

export function weeklyTrainingDays(progress: DetectiveProgress, today = new Date()) {
  const start = new Date(today);
  start.setDate(today.getDate() - 6);
  const startKey = localDateKey(start);
  return progress.trainingDays.filter((day) => day >= startKey && day <= localDateKey(today)).length;
}

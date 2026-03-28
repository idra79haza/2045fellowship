"use client";

import { Confession, CalculatorResult, ChallengeProgress, ComparisonCategory } from "./types";
import { REFRAMING_TEMPLATES } from "./mockData";

const KEYS = {
  calcResult: "nadapge_calc_result",
  confessions: "nadapge_confessions",
  myConfessions: "nadapge_my_confessions",
  challenge: "nadapge_challenge",
  reactions: "nadapge_reactions",
} as const;

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Calculator ────────────────────────────────────────

export function saveCalculatorResult(result: CalculatorResult): void {
  setItem(KEYS.calcResult, result);
}

export function getCalculatorResult(): CalculatorResult | null {
  return getItem<CalculatorResult | null>(KEYS.calcResult, null);
}

// ─── Confessions ───────────────────────────────────────

export function getMyConfessions(): Confession[] {
  return getItem<Confession[]>(KEYS.myConfessions, []);
}

export function addConfession(category: ComparisonCategory, content: string): Confession {
  const templates = REFRAMING_TEMPLATES[category];
  const reframing = templates[Math.floor(Math.random() * templates.length)];

  const confession: Confession = {
    id: "conf-" + Date.now(),
    category,
    content,
    reframing,
    empathyCount: 0,
    cheerCount: 0,
    createdAt: new Date().toISOString(),
  };

  const existing = getMyConfessions();
  setItem(KEYS.myConfessions, [confession, ...existing]);
  return confession;
}

// Reactions (empathy/cheer)
export function getReactions(): Record<string, { empathy: boolean; cheer: boolean }> {
  return getItem(KEYS.reactions, {});
}

export function toggleReaction(confessionId: string, type: "empathy" | "cheer"): boolean {
  const reactions = getReactions();
  const current = reactions[confessionId] || { empathy: false, cheer: false };
  current[type] = !current[type];
  reactions[confessionId] = current;
  setItem(KEYS.reactions, reactions);
  return current[type];
}

// ─── Challenge ─────────────────────────────────────────

export function getChallengeProgress(): ChallengeProgress | null {
  return getItem<ChallengeProgress | null>(KEYS.challenge, null);
}

export function startChallenge(): ChallengeProgress {
  const progress: ChallengeProgress = {
    startDate: new Date().toISOString().split("T")[0],
    completedDays: [],
    reflections: {},
  };
  setItem(KEYS.challenge, progress);
  return progress;
}

export function completeDay(day: number, reflection?: string): ChallengeProgress {
  const progress = getChallengeProgress() || startChallenge();
  if (!progress.completedDays.includes(day)) {
    progress.completedDays.push(day);
  }
  if (reflection) {
    progress.reflections[day] = reflection;
  }
  setItem(KEYS.challenge, progress);
  return progress;
}

export function getCurrentChallengeDay(): number {
  const progress = getChallengeProgress();
  if (!progress) return 0;
  const start = new Date(progress.startDate);
  const now = new Date();
  const diff = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return Math.min(diff + 1, 21);
}

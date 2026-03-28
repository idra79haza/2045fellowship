"use client";

import { User, CheckIn, EmergencyContact, MoodLevel, CareLevel, CARE_LEVELS, CARE_LEVEL_ORDER } from "./types";
import { generateCheckInHistory } from "./mockData";

const STORAGE_KEYS = {
  user: "anbu_user",
  checkIns: "anbu_checkins",
  emergencyContacts: "anbu_emergency",
  isLoggedIn: "anbu_logged_in",
  carePoints: "anbu_care_points",
  badges: "anbu_badges",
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

// Auth
export function login(email: string, _password: string): User | null {
  const mockUser: User = {
    id: "user-1",
    name: "홍길동",
    email,
    phone: "010-1234-5678",
    age: 34,
    address: "서울시 마포구 망원동 123-45",
    district: "마포구",
    livingAlone: true,
    joinedAt: "2026-01-15",
    interests: ["산책", "독서", "요리"],
    bio: "혼자 살지만 외롭지 않은 하루를 만들고 싶습니다.",
  };
  setItem(STORAGE_KEYS.user, mockUser);
  setItem(STORAGE_KEYS.isLoggedIn, true);

  if (!localStorage.getItem(STORAGE_KEYS.checkIns)) {
    setItem(STORAGE_KEYS.checkIns, generateCheckInHistory(30));
  }
  if (!localStorage.getItem(STORAGE_KEYS.emergencyContacts)) {
    setItem(STORAGE_KEYS.emergencyContacts, [
      { id: "ec1", name: "홍어머니", relationship: "어머니", phone: "010-9876-5432" },
      { id: "ec2", name: "김철수", relationship: "친구", phone: "010-5555-1234" },
    ]);
  }
  if (!localStorage.getItem(STORAGE_KEYS.carePoints)) {
    setItem(STORAGE_KEYS.carePoints, 320);
  }
  if (!localStorage.getItem(STORAGE_KEYS.badges)) {
    setItem(STORAGE_KEYS.badges, ["first-checkin", "streak-7", "emergency-setup", "mood-tracker"]);
  }

  return mockUser;
}

export function register(name: string, email: string, _password: string, phone: string, district: string): User {
  const user: User = {
    id: "user-" + Date.now(),
    name,
    email,
    phone,
    age: 30,
    address: `서울시 ${district}`,
    district,
    livingAlone: true,
    joinedAt: new Date().toISOString().split("T")[0],
    interests: [],
    bio: "",
  };
  setItem(STORAGE_KEYS.user, user);
  setItem(STORAGE_KEYS.isLoggedIn, true);
  setItem(STORAGE_KEYS.checkIns, []);
  setItem(STORAGE_KEYS.emergencyContacts, []);
  setItem(STORAGE_KEYS.carePoints, 0);
  setItem(STORAGE_KEYS.badges, []);
  return user;
}

export function logout(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.isLoggedIn);
}

export function getUser(): User | null {
  return getItem<User | null>(STORAGE_KEYS.user, null);
}

export function isLoggedIn(): boolean {
  return getItem<boolean>(STORAGE_KEYS.isLoggedIn, false);
}

// Check-ins
export function getCheckIns(): CheckIn[] {
  return getItem<CheckIn[]>(STORAGE_KEYS.checkIns, []);
}

export function addCheckIn(mood: MoodLevel, note?: string): CheckIn {
  const today = new Date().toISOString().split("T")[0];
  const checkIn: CheckIn = {
    id: "c-" + Date.now(),
    userId: "current",
    date: today,
    mood,
    note,
    createdAt: new Date().toISOString(),
  };
  const existing = getCheckIns().filter((c) => c.date !== today);
  setItem(STORAGE_KEYS.checkIns, [...existing, checkIn]);

  addCarePoints(10);
  const streak = getStreak();
  if (streak === 7) { earnBadge("streak-7"); addCarePoints(50); }
  if (streak === 30) { earnBadge("streak-30"); addCarePoints(200); }
  if (existing.length === 0) earnBadge("first-checkin");
  if (existing.length >= 9) earnBadge("mood-tracker");

  const level = getCareLevel();
  if (level === "sprout") earnBadge("care-sprout");

  return checkIn;
}

export function getTodayCheckIn(): CheckIn | null {
  const today = new Date().toISOString().split("T")[0];
  return getCheckIns().find((c) => c.date === today) || null;
}

export function getStreak(): number {
  const checkIns = getCheckIns();
  if (checkIns.length === 0) return 0;

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    if (checkIns.some((c) => c.date === dateStr)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

// Emergency Contacts
export function getEmergencyContacts(): EmergencyContact[] {
  return getItem<EmergencyContact[]>(STORAGE_KEYS.emergencyContacts, []);
}

export function addEmergencyContact(contact: Omit<EmergencyContact, "id">): EmergencyContact {
  const newContact = { ...contact, id: "ec-" + Date.now() };
  const contacts = getEmergencyContacts();
  setItem(STORAGE_KEYS.emergencyContacts, [...contacts, newContact]);
  earnBadge("emergency-setup");
  addCarePoints(30);
  return newContact;
}

export function removeEmergencyContact(id: string): void {
  const contacts = getEmergencyContacts().filter((c) => c.id !== id);
  setItem(STORAGE_KEYS.emergencyContacts, contacts);
}

// ─── Gamification ─────────────────────────────────────

export function getCarePoints(): number {
  return getItem<number>(STORAGE_KEYS.carePoints, 0);
}

export function addCarePoints(points: number): void {
  const current = getCarePoints();
  setItem(STORAGE_KEYS.carePoints, current + points);
}

export function getCareLevel(): CareLevel {
  const points = getCarePoints();
  const levels = [...CARE_LEVEL_ORDER].reverse();
  for (const level of levels) {
    if (points >= CARE_LEVELS[level].minPoints) return level;
  }
  return "seed";
}

export function getNextCareLevel(): { level: CareLevel; pointsNeeded: number } | null {
  const current = getCareLevel();
  const currentIdx = CARE_LEVEL_ORDER.indexOf(current);
  if (currentIdx >= CARE_LEVEL_ORDER.length - 1) return null;
  const next = CARE_LEVEL_ORDER[currentIdx + 1];
  return { level: next, pointsNeeded: CARE_LEVELS[next].minPoints - getCarePoints() };
}

export function getEarnedBadgeIds(): string[] {
  return getItem<string[]>(STORAGE_KEYS.badges, []);
}

export function earnBadge(badgeId: string): boolean {
  const earned = getEarnedBadgeIds();
  if (!earned.includes(badgeId)) {
    setItem(STORAGE_KEYS.badges, [...earned, badgeId]);
    return true;
  }
  return false;
}

export function getSafetyScore(): number {
  let score = 0;
  const checkIns = getCheckIns();
  const streak = getStreak();
  const contacts = getEmergencyContacts();

  const recentDays = 14;
  const recentCheckIns = checkIns.filter((c) => {
    const diff = (Date.now() - new Date(c.date).getTime()) / 86400000;
    return diff <= recentDays;
  }).length;
  score += Math.min(40, Math.round((recentCheckIns / recentDays) * 40));
  score += Math.min(20, streak * 2);
  score += Math.min(20, contacts.length * 10);

  if (checkIns.length > 0) score += 5;
  if (checkIns.length >= 7) score += 5;
  if (contacts.length >= 2) score += 5;
  if (streak >= 3) score += 5;

  return Math.min(100, score);
}

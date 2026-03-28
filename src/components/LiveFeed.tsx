"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// ─── Activity Data Pools ────────────────────────────────────────────

const DISTRICTS = [
  "마포구", "강남구", "송파구", "서대문구",
  "영등포구", "성동구", "은평구", "광진구",
];

const SURNAMES = ["김", "이", "박", "최", "정", "한", "오", "임"];

const ACTION_TEMPLATES = [
  { text: (d: string, n: string) => `${d} ${n}OO님이 안부를 전했습니다`, type: "checkin" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 7일 연속 체크인 달성!`, type: "streak" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 이웃에게 안부를 보냈습니다`, type: "neighbor" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 14일 연속 체크인!`, type: "streak" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 오늘의 기분을 기록했습니다`, type: "checkin" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 새싹 레벨에 도달했습니다`, type: "level" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 비상 연락망을 등록했습니다`, type: "safety" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 30일 연속 체크인 달성!`, type: "streak" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 동네 모임에 참여했습니다`, type: "community" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 이웃의 안부를 확인했습니다`, type: "neighbor" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 나무 레벨에 도달했습니다`, type: "level" as const },
  { text: (d: string, n: string) => `${d} ${n}OO님이 첫 번째 체크인을 완료했습니다`, type: "checkin" as const },
];

type ActivityType = "checkin" | "streak" | "neighbor" | "level" | "safety" | "community";

interface Activity {
  id: string;
  text: string;
  type: ActivityType;
  district: string;
  surname: string;
  timestamp: number;
  exiting?: boolean;
}

const TYPE_COLORS: Record<ActivityType, { bg: string; text: string }> = {
  checkin:   { bg: "bg-rose-50",    text: "text-rose-600" },
  streak:    { bg: "bg-amber-50",   text: "text-amber-600" },
  neighbor:  { bg: "bg-blue-50",    text: "text-blue-600" },
  level:     { bg: "bg-emerald-50", text: "text-emerald-600" },
  safety:    { bg: "bg-violet-50",  text: "text-violet-600" },
  community: { bg: "bg-cyan-50",    text: "text-cyan-600" },
};

const TYPE_ICONS: Record<ActivityType, string> = {
  checkin: String.fromCodePoint(0x1F497),
  streak: String.fromCodePoint(0x1F525),
  neighbor: String.fromCodePoint(0x1F91D),
  level: String.fromCodePoint(0x1F33F),
  safety: String.fromCodePoint(0x1F6E1) + "\uFE0F",
  community: String.fromCodePoint(0x1F3AF),
};

// ─── Time Label Helper ──────────────────────────────────────────────

function getTimeLabel(timestamp: number): string {
  const diff = Math.floor((Date.now() - timestamp) / 1000);
  if (diff < 10) return "방금 전";
  if (diff < 60) return diff + "초 전";
  if (diff < 3600) return Math.floor(diff / 60) + "분 전";
  return Math.floor(diff / 3600) + "시간 전";
}

// ─── Random Helpers ─────────────────────────────────────────────────

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInterval(): number {
  return 3000 + Math.random() * 5000;
}

// ─── Component ──────────────────────────────────────────────────────

const MAX_VISIBLE = 5;

export default function LiveFeed() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [, setTick] = useState(0);
  const counterRef = useRef(0);

  const generateActivity = useCallback((): Activity => {
    const district = randomFrom(DISTRICTS);
    const surname = randomFrom(SURNAMES);
    const template = randomFrom(ACTION_TEMPLATES);
    counterRef.current += 1;

    return {
      id: `activity-${counterRef.current}-${Date.now()}`,
      text: template.text(district, surname),
      type: template.type,
      district,
      surname,
      timestamp: Date.now(),
    };
  }, []);

  // Seed initial activities with staggered timestamps
  useEffect(() => {
    const initial: Activity[] = [];
    for (let i = 0; i < 3; i++) {
      const activity = generateActivity();
      activity.timestamp = Date.now() - (3 - i) * 60000 * (1 + Math.random());
      initial.push(activity);
    }
    setActivities(initial);
  }, [generateActivity]);

  // Add new activities on a random interval (3-8 seconds)
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        setActivities((prev) => {
          const updated = [...prev];

          // Mark oldest item for exit animation if at max capacity
          if (updated.length >= MAX_VISIBLE) {
            updated[updated.length - 1] = {
              ...updated[updated.length - 1],
              exiting: true,
            };
          }

          // After exit animation completes, remove oldest and prepend new
          setTimeout(() => {
            setActivities((current) => {
              const filtered = current.filter((a) => !a.exiting);
              return [generateActivity(), ...filtered].slice(0, MAX_VISIBLE);
            });
          }, 350);

          return updated;
        });

        scheduleNext();
      }, randomInterval());
    };

    const initialDelay = setTimeout(() => scheduleNext(), 2000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(initialDelay);
    };
  }, [generateActivity]);

  // Refresh time labels every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full">
      {/* Header with live indicator */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-sm font-semibold text-gray-700">
            실시간 활동
          </span>
        </div>
        <span className="text-xs text-gray-400 font-medium tracking-wider">
          LIVE
        </span>
      </div>

      {/* Activity List */}
      <div className="space-y-2 overflow-hidden">
        {activities.map((activity) => {
          const colors = TYPE_COLORS[activity.type];
          const icon = TYPE_ICONS[activity.type];

          return (
            <div
              key={activity.id}
              className={`
                flex items-center gap-3 p-3 rounded-xl
                ${colors.bg} border border-white/60
                shadow-sm transition-all duration-300
                ${activity.exiting
                  ? "opacity-0 -translate-y-2 scale-95"
                  : "animate-fade-in-up"
                }
              `}
            >
              {/* Icon avatar */}
              <div className="relative w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                <span className="text-sm">{icon}</span>
              </div>

              {/* Activity text */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${colors.text} truncate`}>
                  {activity.text}
                </p>
              </div>

              {/* Relative time */}
              <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                {getTimeLabel(activity.timestamp)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom: active user count */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <div className="flex -space-x-1">
          {[
            "bg-rose-400",
            "bg-amber-400",
            "bg-blue-400",
            "bg-emerald-400",
          ].map((color, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-full ${color} border-2 border-white flex items-center justify-center`}
            >
              <span className="text-[8px] text-white font-bold">
                {SURNAMES[i]}
              </span>
            </div>
          ))}
        </div>
        <span className="text-xs text-gray-400">
          지금{" "}
          <span className="font-semibold text-gray-600">2,847</span>명이
          활동 중
        </span>
      </div>
    </div>
  );
}

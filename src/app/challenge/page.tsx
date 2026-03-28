"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Check, Lock, Trophy, Flame, ArrowRight, ChevronRight } from "lucide-react";
import { CHALLENGE_MISSIONS } from "@/lib/mockData";
import {
  getChallengeProgress,
  startChallenge,
  completeDay,
  getCurrentChallengeDay,
} from "@/lib/store";
import type { ChallengeProgress } from "@/lib/types";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  awareness: { bg: "bg-amber-50", text: "text-amber-600" },
  gratitude: { bg: "bg-accent-50", text: "text-accent-600" },
  action: { bg: "bg-primary-50", text: "text-primary-600" },
  connection: { bg: "bg-rose-50", text: "text-rose-600" },
  reflection: { bg: "bg-violet-50", text: "text-violet-600" },
};

export default function ChallengePage() {
  const [progress, setProgress] = useState<ChallengeProgress | null>(null);
  const [currentDay, setCurrentDay] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [reflection, setReflection] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const p = getChallengeProgress();
    setProgress(p);
    if (p) {
      const day = getCurrentChallengeDay();
      setCurrentDay(day);
      setSelectedDay(day);
    }
  }, []);

  function handleStart() {
    const p = startChallenge();
    setProgress(p);
    setCurrentDay(1);
    setSelectedDay(1);
  }

  function handleComplete(day: number) {
    const p = completeDay(day, reflection || undefined);
    setProgress(p);
    setReflection("");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }

  const completedCount = progress?.completedDays.length || 0;
  const streak = getStreak(progress);
  const selectedMission = selectedDay ? CHALLENGE_MISSIONS[selectedDay - 1] : null;

  // ─── Not Started ─────────────────────────
  if (!progress) {
    return (
      <div className="min-h-screen gradient-bg py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-slide-up">
            <div className="w-24 h-24 rounded-3xl gradient-card-success flex items-center justify-center mx-auto mb-8 shadow-lg">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
              <span className="gradient-text">21일</span> 탈비교 챌린지
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto mb-4">
              습관 형성에 21일이 필요합니다. 매일 하나의 미션을 수행하며
              비교 습관을 건강한 습관으로 전환하세요.
            </p>
          </div>

          {/* Week overview */}
          <div className="grid md:grid-cols-3 gap-4 my-12 text-left animate-slide-up" style={{ animationDelay: "0.1s" }}>
            {[
              { week: "1주차", title: "인식", desc: "비교 습관을 알아차리고 기록하기", color: "from-amber-400 to-amber-500" },
              { week: "2주차", title: "전환", desc: "비교 대신 감사·응원·행동으로 바꾸기", color: "from-primary-400 to-primary-500" },
              { week: "3주차", title: "성장", desc: "나만의 기준을 세우고 지속하기", color: "from-accent-400 to-accent-500" },
            ].map((w, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${w.color} mb-3`}>
                  {w.week}
                </div>
                <h3 className="text-lg font-bold mb-1">{w.title}</h3>
                <p className="text-sm text-gray-500">{w.desc}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="inline-flex items-center gap-2 px-10 py-5 text-xl font-bold text-white rounded-2xl gradient-card-success shadow-xl hover:shadow-2xl hover:scale-[1.03] transition-all animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Flame className="w-6 h-6" />
            지금 시작하기
          </button>
        </div>
      </div>
    );
  }

  // ─── In Progress ─────────────────────────
  return (
    <div className="min-h-screen gradient-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header stats */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              <span className="gradient-text">21일</span> 탈비교 챌린지
            </h1>
            <p className="text-gray-500 text-sm mt-1">Day {currentDay} / 21</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="flex items-center gap-1 text-accent-500">
                <Check className="w-5 h-5" />
                <span className="text-2xl font-extrabold">{completedCount}</span>
              </div>
              <span className="text-xs text-gray-400">완료</span>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-amber-500">
                <Flame className="w-5 h-5" />
                <span className="text-2xl font-extrabold">{streak}</span>
              </div>
              <span className="text-xs text-gray-400">연속</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-white rounded-2xl p-4 mb-8 shadow-sm border border-gray-100">
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full gradient-card-success transition-all duration-700"
              style={{ width: `${(completedCount / 21) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            {completedCount}/21일 완료 ({Math.round((completedCount / 21) * 100)}%)
          </p>
        </div>

        <div className="grid md:grid-cols-[240px,1fr] gap-6">
          {/* Day grid */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm h-fit">
            <h3 className="font-bold text-gray-700 text-sm mb-3">미션 캘린더</h3>
            <div className="grid grid-cols-7 gap-1.5">
              {CHALLENGE_MISSIONS.map((m) => {
                const isCompleted = progress.completedDays.includes(m.day);
                const isCurrent = m.day === currentDay;
                const isLocked = m.day > currentDay;
                const isSelected = m.day === selectedDay;
                const catColor = CATEGORY_COLORS[m.category];

                return (
                  <button
                    key={m.day}
                    onClick={() => !isLocked && setSelectedDay(m.day)}
                    disabled={isLocked}
                    className={`w-full aspect-square rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
                      isSelected
                        ? "ring-2 ring-primary-400 ring-offset-1"
                        : ""
                    } ${
                      isCompleted
                        ? "bg-accent-500 text-white"
                        : isCurrent
                        ? "bg-primary-500 text-white animate-pulse-gentle"
                        : isLocked
                        ? "bg-gray-100 text-gray-300"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3 h-3" /> : m.day}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 space-y-1 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-accent-500" />
                <span>완료</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary-500" />
                <span>오늘</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-gray-100" />
                <span>잠김</span>
              </div>
            </div>
          </div>

          {/* Selected mission detail */}
          <div>
            {selectedMission ? (
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm animate-slide-up" key={selectedDay}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-extrabold text-gray-200">
                      D{selectedMission.day}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        CATEGORY_COLORS[selectedMission.category].bg
                      } ${CATEGORY_COLORS[selectedMission.category].text}`}
                    >
                      {selectedMission.categoryLabel}
                    </span>
                  </div>
                  {progress.completedDays.includes(selectedMission.day) && (
                    <span className="flex items-center gap-1 text-accent-500 text-sm font-bold">
                      <Check className="w-4 h-4" />
                      완료됨
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold mb-3">{selectedMission.title}</h2>
                <p className="text-gray-500 leading-relaxed mb-8">
                  {selectedMission.description}
                </p>

                {!progress.completedDays.includes(selectedMission.day) &&
                  selectedMission.day <= currentDay && (
                    <div>
                      <label className="text-sm font-medium text-gray-600 block mb-2">
                        오늘의 소감 (선택)
                      </label>
                      <textarea
                        value={reflection}
                        onChange={(e) => setReflection(e.target.value)}
                        placeholder="미션을 수행하며 느낀 점을 자유롭게 적어주세요..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none resize-none text-gray-700 placeholder-gray-300 transition-all mb-4"
                      />
                      <button
                        onClick={() => handleComplete(selectedMission.day)}
                        className="w-full flex items-center justify-center gap-2 py-4 gradient-card-success text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                      >
                        <Check className="w-5 h-5" />
                        미션 완료!
                      </button>
                    </div>
                  )}

                {progress.reflections[selectedMission.day] && (
                  <div className="bg-gray-50 rounded-xl p-4 mt-4">
                    <p className="text-sm text-gray-500 font-medium mb-1">
                      나의 소감
                    </p>
                    <p className="text-gray-700 text-sm">
                      {progress.reflections[selectedMission.day]}
                    </p>
                  </div>
                )}

                {selectedMission.day > currentDay && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Lock className="w-4 h-4" />
                    Day {selectedMission.day}는 아직 잠겨있습니다
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 border border-gray-100 text-center">
                <p className="text-gray-400">미션을 선택해주세요</p>
              </div>
            )}

            {/* Completion badge */}
            {completedCount >= 21 && (
              <div className="mt-6 gradient-card-success rounded-2xl p-8 text-white text-center animate-bounce-in">
                <Trophy className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-extrabold mb-2">
                  21일 챌린지 완주!
                </h3>
                <p className="text-white/80 mb-4">
                  축하합니다! 비교 습관을 전환하는 21일 여정을 완수했습니다.
                </p>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-accent-600 font-bold rounded-xl"
                >
                  나의 변화 확인하기
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="flex items-center gap-2 px-6 py-3 bg-accent-500 text-white font-bold rounded-full shadow-lg">
            <Check className="w-5 h-5" />
            미션 완료!
          </div>
        </div>
      )}
    </div>
  );
}

function getStreak(progress: ChallengeProgress | null): number {
  if (!progress) return 0;
  const sorted = [...progress.completedDays].sort((a, b) => b - a);
  let streak = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (i === 0 || sorted[i] === sorted[i - 1] - 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

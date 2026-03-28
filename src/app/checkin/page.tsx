"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Heart, Flame, Calendar, Sun, Moon, Cloud, ArrowRight, Check, Sparkles,
  Users, Award, Shield, BarChart3,
} from "lucide-react";
import {
  isLoggedIn, getUser, getTodayCheckIn, addCheckIn, getStreak, getCheckIns,
  getCarePoints, getCareLevel, getNextCareLevel, getEarnedBadgeIds, getSafetyScore,
} from "@/lib/store";
import { MoodLevel, MOOD_EMOJIS, MOOD_LABELS, MOOD_COLORS, CARE_LEVELS, BADGES, CareLevel } from "@/lib/types";
import LiveFeed from "@/components/LiveFeed";

function getGreeting(): { text: string; icon: typeof Sun } {
  const hour = new Date().getHours();
  if (hour < 6) return { text: "늦은 밤이에요", icon: Moon };
  if (hour < 12) return { text: "좋은 아침이에요", icon: Sun };
  if (hour < 18) return { text: "좋은 오후예요", icon: Cloud };
  return { text: "좋은 저녁이에요", icon: Moon };
}

/* ─── Safety Score Ring (SVG) ──────────────────────── */
function SafetyScoreRing({ score }: { score: number }) {
  const radius = 54;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(circumference - (score / 100) * circumference);
    }, 300);
    return () => clearTimeout(timer);
  }, [score, circumference]);

  const getColor = (s: number) => {
    if (s >= 80) return "#10B981";
    if (s >= 60) return "#F59E0B";
    if (s >= 40) return "#F97316";
    return "#EF4444";
  };

  const getLabel = (s: number) => {
    if (s >= 80) return "안전";
    if (s >= 60) return "양호";
    if (s >= 40) return "주의";
    return "위험";
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width={radius * 2} height={radius * 2} className="-rotate-90">
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            fill="none"
            stroke="#F3F4F6"
            strokeWidth={stroke}
          />
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            fill="none"
            stroke={getColor(score)}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold" style={{ color: getColor(score) }}>
            {score}
          </span>
          <span className="text-xs text-gray-400">안전 점수</span>
        </div>
      </div>
      <div
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
        style={{ backgroundColor: getColor(score) }}
      >
        <Shield className="w-3 h-3" />
        {getLabel(score)}
      </div>
    </div>
  );
}

/* ─── Quick Navigation Cards ──────────────────────── */
const QUICK_ACTIONS = [
  { label: "대시보드", href: "/dashboard", icon: BarChart3, color: "text-primary-600", bg: "bg-primary-50", hoverBg: "hover:bg-primary-100" },
  { label: "이웃 둘러보기", href: "/neighbors", icon: Users, color: "text-blue-600", bg: "bg-blue-50", hoverBg: "hover:bg-blue-100" },
  { label: "비상연락망", href: "/emergency", icon: Shield, color: "text-rose-600", bg: "bg-rose-50", hoverBg: "hover:bg-rose-100" },
  { label: "커뮤니티", href: "/community", icon: Heart, color: "text-violet-600", bg: "bg-violet-50", hoverBg: "hover:bg-violet-100" },
];

export default function CheckInPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState("");
  const [todayDone, setTodayDone] = useState(false);
  const [todayMood, setTodayMood] = useState<MoodLevel | null>(null);
  const [streak, setStreak] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [userName, setUserName] = useState("");
  const [totalCheckIns, setTotalCheckIns] = useState(0);
  const [carePoints, setCarePoints] = useState(0);
  const [careLevelKey, setCareLevelKey] = useState<CareLevel>("seed");
  const [newBadge, setNewBadge] = useState<string | null>(null);
  const [todaySafe, setTodaySafe] = useState(0);
  const [safetyScore, setSafetyScore] = useState(0);
  const [showDemoHint, setShowDemoHint] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    const user = getUser();
    if (user) setUserName(user.name);

    const todayCI = getTodayCheckIn();
    if (todayCI) {
      setTodayDone(true);
      setTodayMood(todayCI.mood);
    }
    setStreak(getStreak());
    setTotalCheckIns(getCheckIns().length);
    setCarePoints(getCarePoints());
    setCareLevelKey(getCareLevel());
    setSafetyScore(getSafetyScore());
    setTodaySafe(4823 + Math.floor(Math.random() * 200));

    // Demo mode: show hint if user just registered (0 check-ins) or just logged in (via sessionStorage flag)
    const justArrived = sessionStorage.getItem("anbu_just_arrived");
    const checkIns = getCheckIns();
    if (justArrived || checkIns.length === 0) {
      setShowDemoHint(true);
      sessionStorage.removeItem("anbu_just_arrived");
      const timeout = setTimeout(() => setShowDemoHint(false), 6000);
      return () => clearTimeout(timeout);
    }
  }, [router]);

  const handleCheckIn = () => {
    if (!selectedMood) return;

    const prevBadges = getEarnedBadgeIds();
    addCheckIn(selectedMood, note || undefined);
    const newBadges = getEarnedBadgeIds();

    setTodayDone(true);
    setTodayMood(selectedMood);
    setStreak(getStreak());
    setTotalCheckIns(getCheckIns().length);
    setCarePoints(getCarePoints());
    setCareLevelKey(getCareLevel());
    setSafetyScore(getSafetyScore());
    setShowSuccess(true);
    setTodaySafe((prev) => prev + 1);

    const earned = newBadges.find((b) => !prevBadges.includes(b));
    if (earned) {
      setTimeout(() => {
        setNewBadge(earned);
        setTimeout(() => setNewBadge(null), 4000);
      }, 1500);
    }

    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!mounted) return null;

  const greeting = getGreeting();
  const today = new Date();
  const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일 ${["일", "월", "화", "수", "목", "금", "토"][today.getDay()]}요일`;

  const level = CARE_LEVELS[careLevelKey];
  const nextLevel = getNextCareLevel();

  return (
    <div className="min-h-screen gradient-bg pb-safe">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Greeting */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="flex items-center justify-center gap-2 text-gray-500 mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{dateStr}</span>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <greeting.icon className="w-6 h-6 text-primary-500" />
            <h1 className="text-2xl font-bold">{greeting.text}</h1>
          </div>
          <p className="text-gray-600 text-lg">
            <span className="font-semibold text-primary-600">{userName}</span>님, 오늘 기분은 어떠세요?
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex items-center justify-center gap-3 mb-6 animate-slide-up flex-wrap" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="font-bold text-orange-600 text-sm">{streak}일</span>
            <span className="text-xs text-gray-500">연속</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100">
            <Heart className="w-4 h-4 text-rose-500" />
            <span className="font-bold text-rose-600 text-sm">{totalCheckIns}회</span>
            <span className="text-xs text-gray-500">체크인</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100">
            <span className="text-sm">{level.icon}</span>
            <span className="font-bold text-sm" style={{ color: level.color }}>{level.name}</span>
            <span className="text-xs text-gray-500">{carePoints}P</span>
          </div>
        </div>

        {/* Community Safe Counter */}
        <div className="flex items-center justify-center gap-2 mb-6 animate-slide-up" style={{ animationDelay: "0.15s" }}>
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-safe-50 border border-safe-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safe-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-safe-500" />
            </span>
            <Users className="w-4 h-4 text-safe-600" />
            <span className="text-sm text-safe-700">
              오늘 <strong className="tabular-nums">{todaySafe.toLocaleString()}</strong>명이 안전합니다
            </span>
          </div>
        </div>

        {/* Demo Mode Hint Banner */}
        {showDemoHint && !todayDone && (
          <div className="mb-6 animate-slide-up">
            <div className="relative flex items-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-primary-50 to-violet-50 border border-primary-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-100/0 via-primary-100/30 to-primary-100/0 animate-shimmer" />
              <Sparkles className="w-5 h-5 text-primary-500 shrink-0 animate-pulse-gentle" />
              <div className="relative z-10">
                <p className="text-sm font-semibold text-primary-700">
                  여기서 오늘의 기분을 선택하세요
                </p>
                <p className="text-xs text-primary-500 mt-0.5">
                  아래 이모지 버튼을 눌러 오늘의 안부를 전해보세요
                </p>
              </div>
              <div className="shrink-0 text-primary-400 animate-bounce">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4L10 16M10 16L5 11M10 16L15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* Check-in Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {todayDone ? (
            <div className="p-8 text-center">
              <div className="text-7xl mb-4 animate-float">{todayMood ? MOOD_EMOJIS[todayMood] : "✅"}</div>
              <h2 className="text-2xl font-bold mb-2">오늘의 안부 완료!</h2>
              <p className="text-gray-500 mb-1">
                오늘 기분:{" "}
                <span className="font-semibold" style={{ color: todayMood ? MOOD_COLORS[todayMood] : undefined }}>
                  {todayMood ? MOOD_LABELS[todayMood] : ""}
                </span>
              </p>

              {/* Points earned */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                +10P 적립 완료
              </div>

              {/* Safety Score Ring */}
              <div className="mb-6">
                <SafetyScoreRing score={safetyScore} />
              </div>

              {/* Level progress */}
              {nextLevel && (
                <div className="max-w-xs mx-auto mb-6">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>{level.icon} {level.name}</span>
                    <span>{CARE_LEVELS[nextLevel.level].icon} {CARE_LEVELS[nextLevel.level].name}까지 {nextLevel.pointsNeeded}P</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.min(100, ((carePoints - level.minPoints) / (CARE_LEVELS[nextLevel.level].minPoints - level.minPoints)) * 100)}%`,
                        backgroundColor: level.color,
                      }}
                    />
                  </div>
                </div>
              )}

              <p className="text-sm text-gray-400 mb-6">내일도 잊지 말고 안부를 전해주세요</p>

              {/* Quick Navigation — 4 action cards */}
              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.href}
                      onClick={() => router.push(action.href)}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl ${action.bg} ${action.color} font-medium ${action.hoverBg} transition-all hover:scale-[1.02] active:scale-[0.98] text-sm`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {action.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-8">
              <h2 className="text-xl font-bold text-center mb-6">오늘의 기분을 알려주세요</h2>

              {/* Mood selector — staggered animations */}
              <div className="flex justify-center gap-3 mb-8">
                {([1, 2, 3, 4, 5] as MoodLevel[]).map((mood, index) => (
                  <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-200 animate-scale-in ${
                      selectedMood === mood
                        ? "bg-white shadow-lg scale-110 ring-2"
                        : "hover:bg-gray-50 hover:scale-105"
                    }`}
                    style={{
                      animationDelay: `${index * 0.08}s`,
                      ...(selectedMood === mood ? { "--tw-ring-color": MOOD_COLORS[mood] } as React.CSSProperties : undefined),
                    }}
                  >
                    <span className="text-4xl">{MOOD_EMOJIS[mood]}</span>
                    <span className={`text-xs font-medium ${selectedMood === mood ? "text-gray-900" : "text-gray-400"}`}>
                      {MOOD_LABELS[mood]}
                    </span>
                  </button>
                ))}
              </div>

              {/* Note */}
              {selectedMood && (
                <div className="mb-6 animate-slide-up">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="오늘 하루를 간단히 기록해보세요 (선택사항)"
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none h-24 text-sm"
                  />
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleCheckIn}
                disabled={!selectedMood}
                className={`w-full py-4 rounded-2xl text-white font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg ${
                  selectedMood
                    ? "gradient-card hover:opacity-90 hover:shadow-xl hover:scale-[1.01]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                }`}
              >
                <Heart className="w-5 h-5" fill="currentColor" />
                오늘의 안부 보내기
                {selectedMood && <span className="text-sm opacity-80 ml-1">+10P</span>}
              </button>
            </div>
          )}
        </div>

        {/* Quick tips */}
        {!todayDone && (
          <div className="mt-6 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/40 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-700">알고 계셨나요?</p>
                <p className="text-sm text-gray-500 mt-1">
                  매일 안부를 체크인하면, 미체크인 시 등록된 보호자에게 자동으로 알림이 전송됩니다.
                  비상 연락망을 설정해두면 더 안전합니다.
                </p>
                <button
                  onClick={() => router.push("/emergency")}
                  className="mt-2 text-sm text-primary-600 font-medium flex items-center gap-1 hover:underline"
                >
                  비상 연락망 설정하기
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Feed */}
        <LiveFeed />

        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
            <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-safe-500 text-white shadow-2xl">
              <Check className="w-5 h-5" />
              <span className="font-medium">안부가 전송되었습니다! +10P 적립</span>
            </div>
          </div>
        )}

        {/* New Badge Toast */}
        {newBadge && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-scale-in">
            <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-amber-500 text-white shadow-2xl">
              <span className="text-2xl">{BADGES.find((b) => b.id === newBadge)?.icon}</span>
              <div>
                <div className="font-bold text-sm">새 배지 획득!</div>
                <div className="text-sm opacity-90">{BADGES.find((b) => b.id === newBadge)?.name}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

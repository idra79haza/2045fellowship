"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Heart, Flame, Calendar, TrendingUp, BarChart3, Smile, Shield, Award, Lock,
} from "lucide-react";
import {
  isLoggedIn, getUser, getCheckIns, getStreak,
  getCarePoints, getCareLevel, getNextCareLevel, getEarnedBadgeIds, getSafetyScore,
} from "@/lib/store";
import {
  CheckIn, MOOD_EMOJIS, MOOD_LABELS, MOOD_COLORS, MoodLevel,
  CARE_LEVELS, CARE_LEVEL_ORDER, BADGES, CareLevel,
} from "@/lib/types";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: typeof Heart; label: string; value: string; sub: string; color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm text-gray-500">{label}</span>
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function MoodTooltip({ active, payload }: { active?: boolean; payload?: any[] }) {
  if (!active || !payload?.length) return null;
  const mood = payload[0].value as MoodLevel;
  return (
    <div className="bg-white px-3 py-2 rounded-lg shadow-lg border text-sm">
      <div className="font-medium">{payload[0].payload.date}</div>
      <div className="flex items-center gap-1 mt-1">
        <span>{MOOD_EMOJIS[mood]}</span>
        <span style={{ color: MOOD_COLORS[mood] }}>{MOOD_LABELS[mood]}</span>
      </div>
    </div>
  );
}

function SafetyRing({ score }: { score: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#10B981" : score >= 50 ? "#F59E0B" : "#EF4444";

  return (
    <div className="safety-ring relative inline-flex items-center justify-center">
      <svg width="150" height="150" viewBox="0 0 150 150">
        <circle className="track" cx="75" cy="75" r={radius} strokeWidth="10" />
        <circle
          className="progress"
          cx="75"
          cy="75"
          r={radius}
          strokeWidth="10"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [streak, setStreak] = useState(0);
  const [userName, setUserName] = useState("");
  const [safetyScore, setSafetyScore] = useState(0);
  const [carePoints, setCarePoints] = useState(0);
  const [careLevelKey, setCareLevelKey] = useState<CareLevel>("seed");
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn()) { router.push("/login"); return; }
    const user = getUser();
    if (user) setUserName(user.name);
    setCheckIns(getCheckIns());
    setStreak(getStreak());
    setSafetyScore(getSafetyScore());
    setCarePoints(getCarePoints());
    setCareLevelKey(getCareLevel());
    setEarnedBadges(getEarnedBadgeIds());
  }, [router]);

  if (!mounted) return null;

  const avgMood = checkIns.length
    ? (checkIns.reduce((s, c) => s + c.mood, 0) / checkIns.length).toFixed(1)
    : "0";

  const moodChartData = checkIns.slice(-14).map((c) => ({
    date: c.date.slice(5),
    mood: c.mood,
  }));

  const moodDistribution = [1, 2, 3, 4, 5].map((m) => ({
    mood: MOOD_EMOJIS[m as MoodLevel],
    label: MOOD_LABELS[m as MoodLevel],
    count: checkIns.filter((c) => c.mood === m).length,
    color: MOOD_COLORS[m as MoodLevel],
  }));

  const last30Days = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const ci = checkIns.find((c) => c.date === dateStr);
    last30Days.push({ date: dateStr, day: d.getDate(), mood: ci?.mood || 0 });
  }

  const checkInRate = checkIns.length > 0 ? Math.round((checkIns.length / 30) * 100) : 0;

  const level = CARE_LEVELS[careLevelKey];
  const nextLevel = getNextCareLevel();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{userName}님의 대시보드</h1>
          <p className="text-gray-500 mt-1">나의 안부 활동과 안전 현황을 확인하세요</p>
        </div>

        {/* Safety Score + Care Level Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Safety Score */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-bold">나의 안전 지수</h2>
            </div>
            <div className="flex items-center gap-8">
              <SafetyRing score={safetyScore} />
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-3">안전 지수 구성 요소</div>
                <div className="space-y-2">
                  {[
                    { label: "체크인 꾸준함", max: 40, value: Math.min(40, Math.round((checkIns.filter(c => (Date.now() - new Date(c.date).getTime()) / 86400000 <= 14).length / 14) * 40)) },
                    { label: "연속 체크인", max: 20, value: Math.min(20, streak * 2) },
                    { label: "비상 연락망", max: 20, value: safetyScore >= 60 ? 20 : 10 },
                    { label: "활동 참여", max: 20, value: Math.min(20, earnedBadges.length * 5) },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs mb-0.5">
                        <span className="text-gray-500">{item.label}</span>
                        <span className="font-medium">{item.value}/{item.max}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-primary-400 transition-all"
                          style={{ width: `${(item.value / item.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Care Level + Badges */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold">돌봄 레벨 & 배지</h2>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">{level.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg" style={{ color: level.color }}>{level.name}</span>
                  <span className="text-sm text-gray-400">{carePoints}P</span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{level.description}</p>
                {nextLevel && (
                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                      <span>다음: {CARE_LEVELS[nextLevel.level].icon} {CARE_LEVELS[nextLevel.level].name}</span>
                      <span>{nextLevel.pointsNeeded}P 더 필요</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, ((carePoints - level.minPoints) / (CARE_LEVELS[nextLevel.level].minPoints - level.minPoints)) * 100)}%`,
                          backgroundColor: level.color,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 mb-4">
              {CARE_LEVEL_ORDER.map((lv, i) => {
                const info = CARE_LEVELS[lv];
                const isActive = CARE_LEVEL_ORDER.indexOf(careLevelKey) >= i;
                return (
                  <div key={lv} className="flex-1">
                    <div
                      className={`w-full h-1.5 rounded-full transition-colors ${isActive ? "" : "bg-gray-100"}`}
                      style={isActive ? { backgroundColor: info.color } : undefined}
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {BADGES.map((badge) => {
                const isEarned = earnedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`relative flex flex-col items-center p-2 rounded-xl text-center transition-all ${
                      isEarned ? "bg-amber-50 border border-amber-100" : "bg-gray-50 opacity-40"
                    }`}
                    title={badge.description}
                  >
                    <span className="text-2xl mb-1">{badge.icon}</span>
                    <span className="text-[10px] font-medium leading-tight">{badge.name}</span>
                    {!isEarned && <Lock className="w-3 h-3 text-gray-400 absolute top-1 right-1" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Flame} label="연속 체크인" value={`${streak}일`} sub={streak >= 7 ? "대단해요! 꾸준히 하고 계시네요" : "계속 이어가 보세요!"} color="bg-gradient-to-br from-orange-400 to-red-400" />
          <StatCard icon={Heart} label="총 체크인" value={`${checkIns.length}회`} sub="안부를 나눈 날들" color="bg-gradient-to-br from-rose-400 to-pink-400" />
          <StatCard icon={Smile} label="평균 기분" value={`${avgMood}/5`} sub={Number(avgMood) >= 4 ? "기분 좋은 날이 많으시네요!" : "조금씩 나아지고 있어요"} color="bg-gradient-to-br from-emerald-400 to-teal-400" />
          <StatCard icon={TrendingUp} label="체크인율" value={`${checkInRate}%`} sub="지난 30일 기준" color="bg-gradient-to-br from-blue-400 to-indigo-400" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Mood Trend Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-bold">기분 변화 추이</h2>
              <span className="text-sm text-gray-400 ml-auto">최근 2주</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodChartData}>
                  <defs>
                    <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => MOOD_EMOJIS[v as MoodLevel] || ""} />
                  <Tooltip content={<MoodTooltip />} />
                  <Area type="monotone" dataKey="mood" stroke="#F97316" strokeWidth={3} fill="url(#moodGradient)" dot={{ r: 4, fill: "#F97316", stroke: "#fff", strokeWidth: 2 }} activeDot={{ r: 6, fill: "#F97316", stroke: "#fff", strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Mood Distribution */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-bold">기분 분포</h2>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={moodDistribution} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="mood" width={40} axisLine={false} tickLine={false} tick={{ fontSize: 20 }} />
                  <Tooltip formatter={(value, _name, props) => [`${value}회`, (props.payload as { label: string }).label]} />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={24}>
                    {moodDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Calendar Heatmap */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary-500" />
            <h2 className="text-lg font-bold">체크인 캘린더</h2>
            <span className="text-sm text-gray-400 ml-auto">지난 30일</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {last30Days.map((day) => (
              <div key={day.date} className="group relative">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-transform hover:scale-110 ${day.mood ? "text-white shadow-sm" : "bg-gray-100 text-gray-400"}`}
                  style={day.mood ? { backgroundColor: MOOD_COLORS[day.mood as MoodLevel] } : undefined}
                >
                  {day.mood ? MOOD_EMOJIS[day.mood as MoodLevel] : day.day}
                </div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10">
                  <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {day.date.slice(5)} {day.mood ? MOOD_LABELS[day.mood as MoodLevel] : "미체크인"}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-400">
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-gray-100" /><span>미체크인</span></div>
            {([1, 3, 5] as MoodLevel[]).map((m) => (
              <div key={m} className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: MOOD_COLORS[m] }} />
                <span>{MOOD_LABELS[m]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

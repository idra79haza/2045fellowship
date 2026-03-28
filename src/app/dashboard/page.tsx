"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calculator,
  MessageCircleHeart,
  Target,
  TrendingDown,
  Users,
  ArrowRight,
  BarChart3,
  PieChart,
} from "lucide-react";
import { CalculatorResult, getCategoryInfo } from "@/lib/types";
import { getCalculatorResult } from "@/lib/store";
import { getChallengeProgress } from "@/lib/store";
import { getMyConfessions } from "@/lib/store";
import { MOCK_COMMUNITY_IMPACT } from "@/lib/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardPage() {
  const [calcResult, setCalcResult] = useState<CalculatorResult | null>(null);
  const [challengeProgress, setChallengeProgress] = useState<{ completedDays: number[] } | null>(null);
  const [confessionCount, setConfessionCount] = useState(0);

  useEffect(() => {
    setCalcResult(getCalculatorResult());
    setChallengeProgress(getChallengeProgress());
    setConfessionCount(getMyConfessions().length);
  }, []);

  const impact = MOCK_COMMUNITY_IMPACT;

  const pieData = calcResult?.categoryBreakdown
    .filter((b) => b.cost > 0)
    .map((b) => ({
      name: b.label,
      value: b.cost / 10000,
      color: b.color,
    })) || [];

  const barData = calcResult?.categoryBreakdown.map((b) => ({
    name: getCategoryInfo(b.category).icon + " " + b.label,
    비용: b.cost / 10000,
    스트레스: b.stress * 10,
    fill: b.color,
  })) || [];

  return (
    <div className="min-h-screen gradient-bg py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
            <span className="gradient-text">대시보드</span>
          </h1>
          <p className="text-gray-500 text-lg">
            나의 변화와 커뮤니티의 임팩트를 확인하세요
          </p>
        </div>

        {/* ─── Personal Stats ─────────────────── */}
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary-500" />
            나의 현황
          </h2>

          {calcResult ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  {
                    label: "월간 비교 비용",
                    value: `${(calcResult.monthlyCost / 10000).toLocaleString()}만원`,
                    sub: `연 ${(calcResult.yearlyCost / 10000).toLocaleString()}만원`,
                    color: "text-rose-500",
                    bg: "bg-rose-50",
                  },
                  {
                    label: "비교 스트레스",
                    value: `${calcResult.stressScore}/100`,
                    sub: calcResult.riskLabel,
                    color: "text-amber-500",
                    bg: "bg-amber-50",
                  },
                  {
                    label: "챌린지 진행",
                    value: `${challengeProgress?.completedDays.length || 0}/21`,
                    sub: "일 완료",
                    color: "text-accent-500",
                    bg: "bg-accent-50",
                  },
                  {
                    label: "나의 고백",
                    value: `${confessionCount}`,
                    sub: "개 공유",
                    color: "text-violet-500",
                    bg: "bg-violet-50",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className={`${stat.bg} rounded-2xl p-5 animate-slide-up`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      {stat.label}
                    </p>
                    <p className={`text-2xl font-extrabold ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Bar chart - category breakdown */}
                {barData.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-700 mb-4">
                      영역별 비교 비용 (만원)
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={barData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis type="number" tick={{ fontSize: 12 }} />
                        <YAxis
                          type="category"
                          dataKey="name"
                          tick={{ fontSize: 11 }}
                          width={80}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 12,
                            border: "none",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        />
                        <Bar dataKey="비용" radius={[0, 6, 6, 0]}>
                          {barData.map((entry, i) => (
                            <Cell key={i} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {/* Pie chart - cost distribution */}
                {pieData.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-700 mb-4">
                      비교 비용 분포
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <RePieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {pieData.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => `${Number(value).toLocaleString()}만원`}
                          contentStyle={{
                            borderRadius: 12,
                            border: "none",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        />
                      </RePieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-3 justify-center mt-2">
                      {pieData.map((entry, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 text-xs"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          <span className="text-gray-600">{entry.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
              <Calculator className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-700 mb-2">
                아직 진단을 받지 않았어요
              </h3>
              <p className="text-gray-400 mb-6">
                비교 비용 계산기로 나의 현황을 먼저 확인해보세요
              </p>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 px-6 py-3 gradient-card text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                비교 비용 계산하기
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        {/* ─── Community Impact ───────────────── */}
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-500" />
            커뮤니티 임팩트
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              {
                icon: Calculator,
                value: impact.totalCalculations.toLocaleString(),
                unit: "명",
                label: "진단 완료",
                color: "text-primary-500",
                bg: "bg-primary-50",
              },
              {
                icon: MessageCircleHeart,
                value: impact.totalConfessions.toLocaleString(),
                unit: "개",
                label: "고백 공유",
                color: "text-rose-500",
                bg: "bg-rose-50",
              },
              {
                icon: Target,
                value: impact.totalChallengeParticipants.toLocaleString(),
                unit: "명",
                label: "챌린지 참여",
                color: "text-accent-500",
                bg: "bg-accent-50",
              },
              {
                icon: TrendingDown,
                value: `${impact.avgStressReduction}`,
                unit: "%",
                label: "스트레스 감소",
                color: "text-amber-500",
                bg: "bg-amber-50",
              },
              {
                icon: BarChart3,
                value: `${Math.round(impact.totalIdentifiedCost / 100000000)}`,
                unit: "억원",
                label: "인식된 비교 비용",
                color: "text-violet-500",
                bg: "bg-violet-50",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 border border-gray-100 text-center animate-slide-up"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <Icon className={`w-6 h-6 ${item.color} mx-auto mb-2`} />
                  <div className="text-2xl font-extrabold text-gray-900">
                    {item.value}
                    <span className="text-sm">{item.unit}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* Impact message */}
          <div className="gradient-card rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-extrabold mb-3">
              우리가 함께 인식한 비교 비용
            </h3>
            <p className="text-5xl font-extrabold mb-2">
              {Math.round(impact.totalIdentifiedCost / 100000000).toLocaleString()}억원
            </p>
            <p className="text-white/70 mb-6">
              {impact.totalCalculations.toLocaleString()}명이 자신의 비교 비용을 인식하고,
              변화를 시작했습니다
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-colors"
              >
                나도 참여하기
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/confessions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors"
              >
                다른 사람의 이야기 듣기
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

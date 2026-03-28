"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Plane,
  BookOpen,
  Heart,
  PiggyBank,
  Share2,
  AlertTriangle,
  Clock,
} from "lucide-react";
import {
  CALCULATOR_QUESTIONS,
  CATEGORIES,
  ComparisonCategory,
  CalculatorResult,
  getCategoryInfo,
} from "@/lib/types";
import { saveCalculatorResult } from "@/lib/store";

type Step = "select" | "questions" | "result";

function calculateResult(
  selectedCategories: ComparisonCategory[],
  answers: Record<string, number>
): CalculatorResult {
  let totalMonthlyCost = 0;
  let totalWeeklyHours = 0;
  let totalStress = 0;
  let stressCount = 0;

  const breakdown: CalculatorResult["categoryBreakdown"] = [];

  for (const cat of selectedCategories) {
    const info = getCategoryInfo(cat);
    const moneyQ = CALCULATOR_QUESTIONS.find(
      (q) => q.category === cat && q.type === "money"
    );
    const timeQ = CALCULATOR_QUESTIONS.find(
      (q) => q.category === cat && q.type === "time"
    );
    const stressQ = CALCULATOR_QUESTIONS.find(
      (q) => q.category === cat && q.type === "scale"
    );

    const monthlyCost = moneyQ ? (answers[moneyQ.id] || 0) * 10000 : 0;
    const dailyHours = timeQ ? answers[timeQ.id] || 0 : 0;
    const stress = stressQ ? answers[stressQ.id] || 0 : 0;

    totalMonthlyCost += monthlyCost;
    totalWeeklyHours += dailyHours * 7;

    if (stress > 0) {
      totalStress += stress;
      stressCount++;
    }

    breakdown.push({
      category: cat,
      label: info.label,
      cost: monthlyCost,
      stress,
      color: info.color,
    });
  }

  const yearlyCost = totalMonthlyCost * 12;
  const tenYearCost = yearlyCost * 10;
  const yearlyHours = totalWeeklyHours * 52;
  const avgStress = stressCount > 0 ? Math.round((totalStress / stressCount) * 10) : 0;

  let riskLevel: CalculatorResult["riskLevel"] = "low";
  let riskLabel = "양호";
  if (avgStress >= 70) {
    riskLevel = "critical";
    riskLabel = "매우 위험";
  } else if (avgStress >= 50) {
    riskLevel = "high";
    riskLabel = "위험";
  } else if (avgStress >= 30) {
    riskLevel = "medium";
    riskLabel = "주의";
  }

  const alternatives: CalculatorResult["alternatives"] = [];
  if (yearlyCost > 0) {
    const trips = Math.floor(yearlyCost / 3000000);
    if (trips > 0)
      alternatives.push({
        icon: "✈️",
        label: "해외여행",
        count: `${trips}회`,
      });
    const courses = Math.floor(yearlyCost / 300000);
    if (courses > 0)
      alternatives.push({
        icon: "📚",
        label: "자기계발 과정",
        count: `${courses}개`,
      });
    const donations = Math.floor(yearlyCost / 10000);
    if (donations > 0)
      alternatives.push({
        icon: "💝",
        label: "사회 기부",
        count: `${donations.toLocaleString()}만원`,
      });
    const savings10 = Math.round(tenYearCost / 100000000 * 10) / 10;
    if (savings10 > 0)
      alternatives.push({
        icon: "🏦",
        label: "10년 저축",
        count: `${savings10}억원`,
      });
  }
  if (yearlyHours > 0) {
    const books = Math.floor(yearlyHours / 5);
    if (books > 0)
      alternatives.push({
        icon: "📖",
        label: "독서",
        count: `${books}권`,
      });
  }

  return {
    monthlyCost: totalMonthlyCost,
    yearlyCost,
    tenYearCost,
    weeklyHours: totalWeeklyHours,
    yearlyHours,
    stressScore: avgStress,
    categoryBreakdown: breakdown.sort((a, b) => b.cost - a.cost),
    riskLevel,
    riskLabel,
    alternatives: alternatives.slice(0, 5),
  };
}

function AnimatedNumber({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <>{display.toLocaleString()}</>;
}

export default function CalculatorPage() {
  const [step, setStep] = useState<Step>("select");
  const [selectedCategories, setSelectedCategories] = useState<ComparisonCategory[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const filteredQuestions = CALCULATOR_QUESTIONS.filter((q) =>
    selectedCategories.includes(q.category)
  );

  const currentQuestion = filteredQuestions[currentQuestionIdx];
  const progress = filteredQuestions.length > 0
    ? ((currentQuestionIdx + 1) / filteredQuestions.length) * 100
    : 0;

  function toggleCategory(cat: ComparisonCategory) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  function startQuestions() {
    if (selectedCategories.length === 0) return;
    setCurrentQuestionIdx(0);
    setStep("questions");
  }

  function handleAnswer(value: number) {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }

  function nextQuestion() {
    if (currentQuestionIdx < filteredQuestions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      const r = calculateResult(selectedCategories, answers);
      setResult(r);
      saveCalculatorResult(r);
      setStep("result");
    }
  }

  function prevQuestion() {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx((prev) => prev - 1);
    } else {
      setStep("select");
    }
  }

  function restart() {
    setStep("select");
    setSelectedCategories([]);
    setAnswers({});
    setResult(null);
    setCurrentQuestionIdx(0);
  }

  // ─── Step 1: Category Selection ──────────────
  if (step === "select") {
    return (
      <div className="min-h-screen gradient-bg py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
              <span className="gradient-text">비교 비용</span> 계산기
            </h1>
            <p className="text-gray-500 text-lg">
              어떤 영역에서 비교하고 계신가요? 해당하는 영역을 모두 선택하세요.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`relative rounded-2xl p-6 text-left transition-all border-2 ${
                    isSelected
                      ? "border-primary-400 shadow-lg shadow-primary-100 scale-[1.02]"
                      : "border-transparent bg-white hover:shadow-md"
                  }`}
                  style={{ backgroundColor: isSelected ? cat.bgColor : undefined }}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <span className="text-3xl mb-3 block">{cat.icon}</span>
                  <h3 className="text-lg font-bold mb-1" style={{ color: cat.color }}>
                    {cat.label}
                  </h3>
                  <p className="text-sm text-gray-500">{cat.description}</p>
                </button>
              );
            })}
          </div>

          <div className="text-center">
            <button
              onClick={startQuestions}
              disabled={selectedCategories.length === 0}
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded-2xl gradient-card shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {selectedCategories.length > 0
                ? `${selectedCategories.length}개 영역 진단 시작`
                : "영역을 선택해주세요"}
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-gray-400 mt-4">
              선택한 영역별 2개 질문, 총 {selectedCategories.length * 2}개 질문
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ─── Step 2: Questions ───────────────────────
  if (step === "questions" && currentQuestion) {
    const catInfo = getCategoryInfo(currentQuestion.category);
    const currentValue = answers[currentQuestion.id] || 0;

    return (
      <div className="min-h-screen gradient-bg py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>
                질문 {currentQuestionIdx + 1} / {filteredQuestions.length}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full gradient-card transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 animate-slide-up" key={currentQuestion.id}>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
              style={{ backgroundColor: catInfo.bgColor, color: catInfo.color }}
            >
              <span>{catInfo.icon}</span>
              {catInfo.label}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold mb-3">
              {currentQuestion.question}
            </h2>
            <p className="text-gray-400 text-sm mb-10">{currentQuestion.subtext}</p>

            {/* Value display */}
            <div className="text-center mb-8">
              <span className="text-5xl sm:text-6xl font-extrabold gradient-text">
                {currentValue}
              </span>
              <span className="text-xl text-gray-400 ml-2">
                {currentQuestion.unit}
              </span>
            </div>

            {/* Slider */}
            <div className="mb-4">
              <input
                type="range"
                min={currentQuestion.min}
                max={currentQuestion.max}
                step={currentQuestion.step}
                value={currentValue}
                onChange={(e) => handleAnswer(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>
                  {currentQuestion.min}
                  {currentQuestion.unit}
                </span>
                <span>
                  {currentQuestion.max}
                  {currentQuestion.unit}
                </span>
              </div>
            </div>

            {/* Stress scale labels */}
            {currentQuestion.type === "scale" && (
              <div className="flex justify-between text-xs text-gray-400 mt-1 px-1">
                <span>전혀 없음</span>
                <span>보통</span>
                <span>매우 심함</span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevQuestion}
              className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:text-gray-700 font-medium rounded-xl hover:bg-white transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              이전
            </button>
            <button
              onClick={nextQuestion}
              className="flex items-center gap-2 px-8 py-3 text-white font-bold rounded-xl gradient-card shadow-md hover:shadow-lg transition-all"
            >
              {currentQuestionIdx < filteredQuestions.length - 1
                ? "다음"
                : "결과 확인"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Step 3: Result ──────────────────────────
  if (step === "result" && result) {
    const riskColors = {
      low: { bg: "bg-accent-50", text: "text-accent-600", bar: "bg-accent-500" },
      medium: { bg: "bg-amber-50", text: "text-amber-600", bar: "bg-amber-500" },
      high: { bg: "bg-orange-50", text: "text-orange-600", bar: "bg-orange-500" },
      critical: { bg: "bg-rose-50", text: "text-rose-600", bar: "bg-rose-500" },
    };
    const risk = riskColors[result.riskLevel];

    return (
      <div className="min-h-screen gradient-bg py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 animate-slide-up">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
              당신의 <span className="gradient-text-warm">비교 비용</span> 리포트
            </h1>
            <p className="text-gray-500">비교가 당신에게 요구하는 숨겨진 비용입니다</p>
          </div>

          {/* Main cost card */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100 mb-6 animate-scale-in">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-400 mb-2">
                월간 비교 비용
              </p>
              <div className="text-5xl sm:text-6xl font-extrabold gradient-text-warm mb-1">
                <AnimatedNumber value={Math.round(result.monthlyCost / 10000)} />
                <span className="text-2xl ml-1">만원</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-100">
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-1">연간</p>
                <p className="text-xl font-extrabold text-gray-900">
                  <AnimatedNumber value={Math.round(result.yearlyCost / 10000)} />
                  <span className="text-sm ml-0.5">만원</span>
                </p>
              </div>
              <div className="text-center border-x border-gray-100">
                <p className="text-xs text-gray-400 mb-1">10년간</p>
                <p className="text-xl font-extrabold text-gray-900">
                  {result.tenYearCost >= 100000000
                    ? <>
                        <AnimatedNumber value={Math.round(result.tenYearCost / 100000000 * 10) / 10} />
                        <span className="text-sm ml-0.5">억원</span>
                      </>
                    : <>
                        <AnimatedNumber value={Math.round(result.tenYearCost / 10000)} />
                        <span className="text-sm ml-0.5">만원</span>
                      </>
                  }
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-1">연간 SNS 시간</p>
                <p className="text-xl font-extrabold text-gray-900">
                  <AnimatedNumber value={Math.round(result.yearlyHours)} />
                  <span className="text-sm ml-0.5">시간</span>
                </p>
              </div>
            </div>
          </div>

          {/* Stress score */}
          <div className={`rounded-2xl p-6 mb-6 ${risk.bg} animate-slide-up`} style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-5 h-5 ${risk.text}`} />
                <span className="font-bold text-gray-800">비교 스트레스 지수</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${risk.text} ${risk.bg}`}>
                {result.riskLabel}
              </span>
            </div>
            <div className="h-3 bg-white/50 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${risk.bar} transition-all duration-1000`}
                style={{ width: `${result.stressScore}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0</span>
              <span className="font-bold">{result.stressScore}/100</span>
              <span>100</span>
            </div>
          </div>

          {/* Category breakdown */}
          <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-100 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-bold text-gray-800 mb-4">영역별 비교 비용</h3>
            <div className="space-y-4">
              {result.categoryBreakdown.map((item) => {
                const maxCost = Math.max(...result.categoryBreakdown.map((b) => b.cost));
                const pct = maxCost > 0 ? (item.cost / maxCost) * 100 : 0;
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">
                        {getCategoryInfo(item.category).icon} {item.label}
                      </span>
                      <span className="font-bold" style={{ color: item.color }}>
                        월 {(item.cost / 10000).toLocaleString()}만원
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alternatives */}
          {result.alternatives.length > 0 && (
            <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-100 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-bold text-gray-800 mb-2">
                이 비용으로 할 수 있는 것
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                비교에 쓰는 연간 {(result.yearlyCost / 10000).toLocaleString()}만원과 {Math.round(result.yearlyHours)}시간으로
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {result.alternatives.map((alt, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors"
                  >
                    <span className="text-2xl">{alt.icon}</span>
                    <div>
                      <div className="text-lg font-extrabold text-gray-900">
                        {alt.count}
                      </div>
                      <div className="text-xs text-gray-500">{alt.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share card */}
          <div className="gradient-card rounded-2xl p-8 text-white text-center mb-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <p className="text-white/80 text-sm mb-2">나의 비교 비용 요약</p>
            <p className="text-3xl font-extrabold mb-1">
              월 {(result.monthlyCost / 10000).toLocaleString()}만원
            </p>
            <p className="text-white/70 text-sm mb-4">
              연 {(result.yearlyCost / 10000).toLocaleString()}만원 · 스트레스 {result.stressScore}/100
            </p>
            <p className="text-lg font-bold">나답게 nadapge</p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: "0.5s" }}>
            <Link
              href="/confessions"
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white rounded-2xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all font-semibold text-gray-700"
            >
              <Heart className="w-5 h-5 text-rose-500" />
              비교 경험 익명 공유하기
            </Link>
            <Link
              href="/challenge"
              className="flex items-center justify-center gap-2 px-6 py-4 gradient-card-success text-white rounded-2xl shadow-md hover:shadow-lg transition-all font-semibold"
            >
              <Check className="w-5 h-5" />
              21일 탈비교 챌린지 시작
            </Link>
          </div>

          <div className="text-center mt-6">
            <button
              onClick={restart}
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              다시 계산하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

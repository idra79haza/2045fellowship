"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight, ArrowLeft, AlertTriangle, Clock, RotateCcw } from "lucide-react";

interface Question {
  id: number;
  question: string;
  context: string;
  options: { label: string; score: number; detail: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "현재 함께 사는 사람이 있나요?",
    context: "동거인의 유무는 고독사 위험도의 가장 큰 변수입니다.",
    options: [
      { label: "혼자 삽니다", score: 30, detail: "1인 가구는 고독사 위험이 5배 높습니다" },
      { label: "반려동물과 함께", score: 20, detail: "반려동물은 고립감을 줄이지만 비상 시 도움이 되진 않습니다" },
      { label: "룸메이트/가족과 함께", score: 5, detail: "동거인이 있으면 이상 징후를 빠르게 감지할 수 있습니다" },
    ],
  },
  {
    id: 2,
    question: "매일 연락하는 사람이 있나요?",
    context: "일상적 소통 빈도는 사회적 고립도를 측정하는 핵심 지표입니다.",
    options: [
      { label: "거의 없습니다", score: 30, detail: "사회적 고립은 하루 15개비 흡연과 같은 건강 위험입니다" },
      { label: "1~2명 정도", score: 15, detail: "소수의 연결이라도 큰 차이를 만듭니다" },
      { label: "3명 이상", score: 5, detail: "활발한 소통 네트워크는 강력한 안전망입니다" },
    ],
  },
  {
    id: 3,
    question: "밖에 나가는 일상적인 이유가 있나요?",
    context: "직장, 학교, 정기 활동 등 외부와의 접점이 있는지 확인합니다.",
    options: [
      { label: "재택근무 / 무직 / 은퇴", score: 25, detail: "외부 접점이 없으면 이상 발생 시 인지가 늦어집니다" },
      { label: "주 2~3회 외출", score: 12, detail: "간헐적 외출은 부분적 안전망을 제공합니다" },
      { label: "매일 출근/등교", score: 3, detail: "매일 외부 접점이 있으면 결근 시 주변에서 인지합니다" },
    ],
  },
  {
    id: 4,
    question: "이웃의 얼굴이나 이름을 알고 있나요?",
    context: "이웃 관계는 고독사 예방의 마지막 방어선입니다.",
    options: [
      { label: "전혀 모릅니다", score: 25, detail: "이웃을 모르면 우편물이 쌓여도 아무도 의심하지 않습니다" },
      { label: "얼굴 정도는 압니다", score: 12, detail: "얼굴을 아는 수준에서는 며칠 뒤에야 이상을 감지합니다" },
      { label: "인사하고 가끔 대화합니다", score: 3, detail: "이웃과의 소통은 가장 가까운 안전망입니다" },
    ],
  },
  {
    id: 5,
    question: "홀로 사는 부모님(또는 가족)이 있나요?",
    context: "이 질문은 당신뿐 아니라 당신 주변의 위험도 보여줍니다.",
    options: [
      { label: "네, 연락도 자주 못합니다", score: 25, detail: "독거 부모와의 소통 공백은 고독사 위험으로 직결됩니다" },
      { label: "네, 주 1회 정도 연락합니다", score: 12, detail: "주 1회 연락이면 최대 7일간 이상을 모를 수 있습니다" },
      { label: "아니오 / 매일 연락합니다", score: 3, detail: "매일 연락은 가장 확실한 안부 확인 방법입니다" },
    ],
  },
];

function getRiskLevel(score: number): {
  level: string;
  days: string;
  color: string;
  bgColor: string;
  message: string;
  detail: string;
} {
  if (score >= 100) {
    return {
      level: "매우 위험",
      days: "7일 이상",
      color: "text-red-600",
      bgColor: "bg-red-50 border-red-200",
      message: "현재 상태라면, 위급 상황 발생 시 일주일 넘게 아무도 모를 수 있습니다.",
      detail: "실제 고독사 사례의 32%가 사망 후 7일 이상 경과 후 발견됩니다. 지금 당장 안전망을 구축하세요.",
    };
  }
  if (score >= 70) {
    return {
      level: "위험",
      days: "3~7일",
      color: "text-orange-600",
      bgColor: "bg-orange-50 border-orange-200",
      message: "지금 쓰러진다면, 3일에서 일주일이 지나야 누군가 알아챌 수 있습니다.",
      detail: "고독사 사망자의 평균 발견 소요 시간은 48시간입니다. 당신은 그보다 더 긴 시간이 걸릴 수 있습니다.",
    };
  }
  if (score >= 40) {
    return {
      level: "주의",
      days: "1~3일",
      color: "text-amber-600",
      bgColor: "bg-amber-50 border-amber-200",
      message: "비교적 빠르게 발견될 수 있지만, 24시간 이상의 공백이 존재합니다.",
      detail: "골든타임은 보통 4~6시간입니다. 1일의 공백도 생사를 가를 수 있습니다.",
    };
  }
  return {
    level: "양호",
    days: "24시간 이내",
    color: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
    message: "주변에 안전망이 잘 갖춰져 있습니다.",
    detail: "하지만 당신 주변의 1인 가구 이웃은 그렇지 않을 수 있습니다. 안부를 나눠주세요.",
  };
}

export default function QuizPage() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const totalScore = answers.reduce((s, a) => s + a, 0);
  const risk = getRiskLevel(totalScore);

  const handleSelect = (score: number, optionIdx: number) => {
    setSelectedOption(optionIdx);
    setShowDetail(true);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    const score = QUESTIONS[currentQ].options[selectedOption].score;
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    setSelectedOption(null);
    setShowDetail(false);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setStep("result");
    }
  };

  const handleBack = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      const newAnswers = answers.slice(0, -1);
      setAnswers(newAnswers);
      setSelectedOption(null);
      setShowDetail(false);
    }
  };

  const restart = () => {
    setStep("intro");
    setCurrentQ(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowDetail(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Intro */}
      {step === "intro" && (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-lg text-center animate-slide-up">
            <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-8">
              <Clock className="w-10 h-10 text-red-400" />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6">
              당신이 지금<br />
              <span className="text-red-400">쓰러진다면,</span><br />
              며칠 만에<br />
              발견될까요?
            </h1>

            <p className="text-gray-400 text-lg mb-4 leading-relaxed">
              대한민국에서 매일 <strong className="text-white">9명 이상</strong>이<br />
              홀로 세상을 떠나고 있습니다.
            </p>
            <p className="text-gray-500 text-sm mb-10">
              5개 질문으로 나의 고독 위험도를 확인하세요.<br />
              소요시간: 약 1분
            </p>

            <button
              onClick={() => setStep("quiz")}
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl bg-red-500 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/25"
            >
              진단 시작하기
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-8">
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-400 transition-colors">
                안부 서비스로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quiz */}
      {step === "quiz" && (
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-xl animate-slide-up" key={currentQ}>
            {/* Progress */}
            <div className="flex items-center gap-3 mb-8">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
                    i < currentQ ? "bg-red-500" : i === currentQ ? "bg-red-400" : "bg-gray-800"
                  }`}
                />
              ))}
            </div>

            <div className="text-sm text-gray-500 mb-2">
              질문 {currentQ + 1} / {QUESTIONS.length}
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              {QUESTIONS[currentQ].question}
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              {QUESTIONS[currentQ].context}
            </p>

            <div className="space-y-3 mb-8">
              {QUESTIONS[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt.score, i)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
                    selectedOption === i
                      ? "border-red-500 bg-red-500/10"
                      : "border-gray-800 bg-gray-900 hover:border-gray-700 hover:bg-gray-800/80"
                  }`}
                >
                  <div className="font-semibold text-lg">{opt.label}</div>
                  {selectedOption === i && showDetail && (
                    <div className="mt-2 text-sm text-red-300 animate-slide-up">
                      {opt.detail}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={currentQ === 0}
                className="flex items-center gap-1 px-4 py-2 text-sm text-gray-500 hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                이전
              </button>

              <button
                onClick={handleNext}
                disabled={selectedOption === null}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedOption !== null
                    ? "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/25"
                    : "bg-gray-800 text-gray-600 cursor-not-allowed"
                }`}
              >
                {currentQ === QUESTIONS.length - 1 ? "결과 보기" : "다음"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Result */}
      {step === "result" && (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-lg animate-slide-up">
            <div className="text-center mb-8">
              <div className="text-sm text-gray-500 mb-4">당신의 진단 결과</div>

              <div className={`inline-block px-6 py-3 rounded-2xl text-lg font-bold mb-6 border ${risk.bgColor} ${risk.color}`}>
                위험 등급: {risk.level}
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold mb-2">
                당신은 약{" "}
                <span className={risk.color}>{risk.days}</span>
                {" "}후에<br />발견됩니다
              </h2>
            </div>

            {/* Score visualization */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-6">
              <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                <span>안전</span>
                <span>위험</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-4 mb-4">
                <div
                  className="h-4 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${Math.min((totalScore / 135) * 100, 100)}%`,
                    background: totalScore >= 100
                      ? "linear-gradient(90deg, #F59E0B, #EF4444)"
                      : totalScore >= 70
                      ? "linear-gradient(90deg, #F59E0B, #F97316)"
                      : totalScore >= 40
                      ? "linear-gradient(90deg, #22C55E, #F59E0B)"
                      : "linear-gradient(90deg, #22C55E, #22C55E)",
                  }}
                />
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold">{totalScore}</span>
                <span className="text-gray-500">점 / 135점</span>
              </div>
            </div>

            {/* Message */}
            <div className={`rounded-2xl p-6 border mb-6 ${risk.bgColor}`}>
              <div className="flex items-start gap-3">
                <AlertTriangle className={`w-6 h-6 ${risk.color} shrink-0 mt-0.5`} />
                <div>
                  <p className={`font-semibold text-lg ${risk.color} mb-2`}>{risk.message}</p>
                  <p className="text-sm text-gray-600">{risk.detail}</p>
                </div>
              </div>
            </div>

            {/* Statistics context */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-8">
              <h3 className="font-bold text-white mb-4">대한민국 고독사 현실</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-gray-800">
                  <div className="text-2xl font-bold text-red-400">3,378명</div>
                  <div className="text-xs text-gray-400 mt-1">연간 고독사 사망자</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-800">
                  <div className="text-2xl font-bold text-orange-400">48시간</div>
                  <div className="text-xs text-gray-400 mt-1">평균 발견 시간</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-800">
                  <div className="text-2xl font-bold text-amber-400">750만+</div>
                  <div className="text-xs text-gray-400 mt-1">1인 가구 수</div>
                </div>
                <div className="p-3 rounded-xl bg-gray-800">
                  <div className="text-2xl font-bold text-yellow-400">40%↑</div>
                  <div className="text-xs text-gray-400 mt-1">5년간 증가율</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3 text-center">
              <p className="text-gray-400 text-sm mb-4">
                <strong className="text-white">안부</strong>는 매일 한 번 체크인으로<br />
                이 위험을 <strong className="text-green-400">0일</strong>로 줄입니다.
              </p>

              <Link
                href="/register"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl gradient-card text-white shadow-lg hover:opacity-90 transition-opacity"
              >
                <Heart className="w-5 h-5" fill="currentColor" />
                안부 시작하기
              </Link>

              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={restart}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  다시 진단하기
                </button>
                <Link href="/simulation" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                  7일간의 고독 체험하기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

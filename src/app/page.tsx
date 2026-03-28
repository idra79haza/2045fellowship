"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, MessageCircleHeart, Target, TrendingDown, Users, ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/lib/types";
import { MOCK_COMMUNITY_IMPACT } from "@/lib/mockData";

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(end * eased));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const STATS = [
  { value: 29, suffix: "명", label: "10만명당 자살률", sub: "OECD 1위 · 평균의 2.7배", color: "text-rose-500" },
  { value: 72, suffix: "%", label: "합계출산율 0.72", sub: "세계 최저 · OECD 평균 1.5명", color: "text-amber-500" },
  { value: 26, suffix: "조원", label: "연간 사교육비", sub: "GDP 대비 세계 최고 수준", color: "text-primary-500" },
  { value: 33, suffix: "위", label: "삶의 만족도", sub: "OECD 38개국 중", color: "text-violet-500" },
];

const VICIOUS_CYCLE = [
  { icon: "👀", label: "비교", desc: "타인과 끊임없는 비교" },
  { icon: "😰", label: "불안", desc: "자존감 하락, 열등감" },
  { icon: "💸", label: "과소비", desc: "보여주기식 소비" },
  { icon: "📉", label: "빚", desc: "감당 못 할 가계부채" },
  { icon: "😔", label: "우울", desc: "정신건강 악화" },
  { icon: "🔄", label: "반복", desc: "더 강한 비교로 회귀" },
];

const FEATURES = [
  {
    icon: Calculator,
    title: "비교 비용 계산기",
    desc: "비교 때문에 쓰는 돈·시간·감정을 정량화합니다. '나는 비교에 월 얼마를 쓰고 있나?'",
    href: "/calculator",
    iconColor: "#6366F1",
    bgColor: "bg-primary-50",
  },
  {
    icon: MessageCircleHeart,
    title: "익명 고백 + 리프레이밍",
    desc: "비교로 힘들었던 경험을 익명으로 공유하고, AI 리프레이밍으로 새로운 시각을 얻으세요.",
    href: "/confessions",
    iconColor: "#F43F5E",
    bgColor: "bg-rose-50",
  },
  {
    icon: Target,
    title: "21일 탈비교 챌린지",
    desc: "과학적으로 설계된 21일 미션으로 비교 습관을 전환합니다. 매일 작은 실천, 큰 변화.",
    href: "/challenge",
    iconColor: "#10B981",
    bgColor: "bg-accent-50",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ─── Hero ─────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center gradient-bg">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary-200/30 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-violet-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-100/20 rounded-full blur-3xl animate-pulse-gentle" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-primary-100 text-sm text-primary-600 font-medium mb-8 animate-slide-up">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              대한민국 비교문화 실태 진단 서비스
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              당신은 오늘<br />
              <span className="gradient-text">몇 번 비교</span>했나요?
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              한국인의 <strong className="text-gray-900">87%</strong>가 타인과의 비교로 스트레스를 받고 있습니다.
              비교는 눈에 보이지 않지만, <strong className="text-rose-500">측정 가능한 비용</strong>을 만들고 있습니다.
              당신의 비교 비용을 계산하고, 비교에서 벗어나는 첫 걸음을 시작하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-white rounded-2xl gradient-card shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
              >
                내 비교 비용 계산하기
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/confessions"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-primary-600 bg-white rounded-2xl border-2 border-primary-100 hover:border-primary-300 hover:bg-primary-50 transition-all"
              >
                익명 고백 보기
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      {/* ─── Problem Statistics ───────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              비교문화가 만든 <span className="gradient-text-warm">대한민국의 현실</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              이 숫자들의 공통 원인 중 하나는 <strong className="text-gray-700">&lsquo;끊임없는 비교&rsquo;</strong>입니다
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {STATS.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all">
                <div className={`text-3xl sm:text-4xl md:text-5xl font-extrabold ${stat.color} mb-2`}>
                  <AnimatedCounter end={stat.value} duration={2000} />
                  <span className="text-lg sm:text-xl ml-1">{stat.suffix}</span>
                </div>
                <div className="text-sm font-bold text-gray-800 mb-1">{stat.label}</div>
                <div className="text-xs text-gray-400">{stat.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
              출처: 보건복지부 2024 자살통계연보, 통계청, OECD Better Life Index
            </p>
          </div>
        </div>
      </section>

      {/* ─── Vicious Cycle ────────────────────────── */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              비교가 만드는 <span className="text-rose-500">악순환</span>
            </h2>
            <p className="text-gray-500 text-lg">한 번의 비교가 끝없는 고통의 사이클을 만듭니다</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-2 max-w-4xl mx-auto">
            {VICIOUS_CYCLE.map((item, i) => (
              <div key={i} className="flex items-center gap-2 md:gap-4">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white shadow-md flex flex-col items-center justify-center hover:shadow-lg hover:-translate-y-1 transition-all">
                    <span className="text-2xl md:text-3xl mb-1">{item.icon}</span>
                    <span className="text-sm font-bold text-gray-800">{item.label}</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-2 max-w-[100px]">{item.desc}</span>
                </div>
                {i < VICIOUS_CYCLE.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-gray-300 flex-shrink-0 hidden md:block" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 font-medium">
              이 악순환을 끊으려면, 먼저 <span className="text-primary-600 font-bold">&lsquo;인식&rsquo;</span>해야 합니다
            </p>
          </div>
        </div>
      </section>

      {/* ─── 6 Comparison Areas ───────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              우리가 비교하는 <span className="gradient-text">6가지 영역</span>
            </h2>
            <p className="text-gray-500 text-lg">어떤 영역에서 가장 많이 비교하고 계신가요?</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all cursor-default"
                style={{ backgroundColor: cat.bgColor }}
              >
                <span className="text-3xl mb-3 block">{cat.icon}</span>
                <h3 className="text-lg font-bold mb-1" style={{ color: cat.color }}>{cat.label}</h3>
                <p className="text-sm text-gray-500">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─────────────────────────────── */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              <span className="gradient-text">나답게</span>가 제안하는 솔루션
            </h2>
            <p className="text-gray-500 text-lg">인식하고, 공유하고, 전환하세요</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <Link
                  key={i}
                  href={feat.href}
                  className="group bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all"
                >
                  <div className={`w-14 h-14 rounded-2xl ${feat.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" style={{ color: feat.iconColor }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-4">{feat.desc}</p>
                  <div className="flex items-center gap-1 text-primary-500 font-semibold text-sm group-hover:gap-2 transition-all">
                    시작하기 <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Community Impact ─────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              함께 만드는 <span className="gradient-text">변화</span>
            </h2>
            <p className="text-gray-500 text-lg">비교에서 벗어나는 여정에 함께하고 있는 사람들</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Calculator, count: MOCK_COMMUNITY_IMPACT.totalCalculations, unit: "명", label: "비교 비용 진단 완료", color: "text-primary-500", bg: "bg-primary-50" },
              { icon: MessageCircleHeart, count: MOCK_COMMUNITY_IMPACT.totalConfessions, unit: "개", label: "익명 고백 공유", color: "text-rose-500", bg: "bg-rose-50" },
              { icon: Users, count: MOCK_COMMUNITY_IMPACT.totalChallengeParticipants, unit: "명", label: "챌린지 참여중", color: "text-accent-500", bg: "bg-accent-50" },
              { icon: TrendingDown, count: MOCK_COMMUNITY_IMPACT.avgStressReduction, unit: "%", label: "평균 스트레스 감소", color: "text-amber-500", bg: "bg-amber-50" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="text-center p-6">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${item.bg} mx-auto mb-4`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">
                    <AnimatedCounter end={item.count} duration={2500} />
                    <span className="text-lg">{item.unit}</span>
                  </div>
                  <div className="text-sm text-gray-500">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────── */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              참여자들의 <span className="gradient-text">이야기</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { quote: "비교 비용을 계산해보니 월 47만원이었어요. 1년이면 564만원... 충격받고 명품 앱 삭제했습니다.", author: "28세, 직장인", change: "월 비교 소비 72% 감소" },
              { quote: "익명으로 고백을 쓰면서 울었어요. 리프레이밍 메시지를 읽고 나서야 제가 왜 힘들었는지 알게 됐어요.", author: "35세, 주부", change: "자기 비교 인식 시작" },
              { quote: "21일 챌린지 완주하면서 SNS 사용 시간이 하루 3시간에서 30분으로 줄었습니다. 삶이 가벼워졌어요.", author: "24세, 대학생", change: "SNS 시간 83% 감소" },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <p className="text-gray-700 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">{t.author}</span>
                  <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-3 py-1 rounded-full">{t.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
            비교를 멈추고,<br />
            <span className="gradient-text">나답게 살기 시작하세요</span>
          </h2>
          <p className="text-lg text-gray-500 mb-10">
            2분이면 충분합니다. 당신의 비교 비용을 확인하고, 변화의 첫 걸음을 내딛어보세요.
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-white rounded-2xl gradient-card shadow-xl hover:shadow-2xl hover:scale-[1.03] transition-all animate-glow-pulse"
          >
            무료로 내 비교 비용 계산하기
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────── */}
      <footer className="py-12 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-card flex items-center justify-center">
                <span className="text-white text-sm font-bold">N</span>
              </div>
              <span className="text-white font-bold">나답게</span>
              <span className="text-sm ml-2">비교를 멈추고, 나답게 살다</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/calculator" className="hover:text-white transition-colors">비교 비용 계산기</Link>
              <Link href="/confessions" className="hover:text-white transition-colors">익명 고백</Link>
              <Link href="/challenge" className="hover:text-white transition-colors">21일 챌린지</Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
            <p>본 서비스의 통계 데이터는 보건복지부, 통계청, OECD 공식 자료를 기반으로 합니다.</p>
            <p className="mt-1">위기 상담이 필요하시면 자살예방상담전화 1393, 정신건강위기상담전화 1577-0199로 연락해주세요.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

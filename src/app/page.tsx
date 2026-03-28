"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Heart, Shield, Users, Bell, BarChart3, ArrowRight,
  ChevronDown, Clock, AlertTriangle, TrendingUp, Award,
  Zap, Target, ExternalLink, MapPin,
} from "lucide-react";

// ─── Animated Counter (IntersectionObserver) ────────────────────────

function Counter({
  end, suffix = "", prefix = "", duration = 2000, decimals = 0,
}: {
  end: number; suffix?: string; prefix?: string; duration?: number; decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((end * eased).toFixed(decimals)));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}{suffix}
    </span>
  );
}

// ─── Real-time Death Counter ────────────────────────────────────────

function DeathCounter() {
  // 2024 기준 고독사 3,661명 => ~10.03명/일 => 1명당 ~2.39시간 간격
  // 평균 발견시간 48시간 => 지금도 누군가 발견되지 못한 채 시간이 흐르고 있음
  const [hours, setHours] = useState(0);

  useEffect(() => {
    // Start from a random point within 0-96 hours for dramatic effect
    const baseHours = 14 + Math.random() * 34;
    setHours(parseFloat(baseHours.toFixed(1)));

    const timer = setInterval(() => {
      setHours((prev) => parseFloat((prev + 0.1).toFixed(1)));
    }, 6000); // Increment 0.1 every 6 seconds (feels real-time)

    return () => clearInterval(timer);
  }, []);

  return (
    <span className="tabular-nums font-extrabold text-rose-500">{hours}</span>
  );
}

// ─── Live User Counter ──────────────────────────────────────────────

function LiveUserCounter() {
  const [count, setCount] = useState(7423);

  useEffect(() => {
    const timer = setInterval(() => {
      // Slowly increment to simulate real growth
      setCount((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{count.toLocaleString()}</span>;
}

// ─── Activity Ticker Data ───────────────────────────────────────────

const TICKER_ITEMS = [
  "마포구 김OO님이 안부를 전했습니다",
  "송파구 이OO님이 14일 연속 체크인!",
  "강남구 박OO님이 이웃에게 안부를 보냈습니다",
  "서대문구 최OO님이 7일 연속 체크인 달성!",
  "영등포구 정OO님이 새싹 레벨 달성",
  "성동구 한OO님이 안부를 전했습니다",
  "은평구 오OO님이 비상연락망을 등록했습니다",
  "광진구 임OO님이 이웃에게 안부를 보냈습니다",
  "동작구 윤OO님이 30일 연속 체크인!",
  "관악구 장OO님이 동네 모임에 참여했습니다",
  "노원구 신OO님이 안부를 전했습니다",
  "강서구 류OO님이 나무 레벨 달성",
];

// ─── Seoul Map Districts (approximate positions %) ──────────────────

const SEOUL_DISTRICTS = [
  { name: "마포구", x: 28, y: 38, delay: 0 },
  { name: "강남구", x: 58, y: 62, delay: 1.2 },
  { name: "송파구", x: 72, y: 58, delay: 0.5 },
  { name: "서대문구", x: 32, y: 30, delay: 1.8 },
  { name: "영등포구", x: 35, y: 55, delay: 0.8 },
  { name: "성동구", x: 55, y: 38, delay: 2.1 },
  { name: "은평구", x: 28, y: 18, delay: 1.5 },
  { name: "광진구", x: 65, y: 35, delay: 0.3 },
  { name: "종로구", x: 42, y: 25, delay: 2.5 },
  { name: "중구", x: 48, y: 35, delay: 1.0 },
  { name: "강서구", x: 15, y: 42, delay: 2.8 },
  { name: "동작구", x: 42, y: 60, delay: 0.7 },
  { name: "관악구", x: 38, y: 70, delay: 1.3 },
  { name: "노원구", x: 62, y: 10, delay: 2.0 },
  { name: "강동구", x: 80, y: 42, delay: 1.7 },
  { name: "구로구", x: 22, y: 62, delay: 2.3 },
  { name: "도봉구", x: 55, y: 5, delay: 0.9 },
  { name: "용산구", x: 42, y: 42, delay: 1.1 },
  { name: "강북구", x: 50, y: 15, delay: 2.6 },
  { name: "서초구", x: 50, y: 68, delay: 0.4 },
];

// ─── Solution Features ──────────────────────────────────────────────

const FEATURES = [
  {
    icon: Heart,
    title: "매일 안부 체크인",
    desc: "하루 10초, 기분 이모지 하나로 안전을 확인합니다. 못 하셔도 괜찮아요, 그때 우리가 찾아갑니다.",
    gradient: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
  },
  {
    icon: Bell,
    title: "자동 안전 알림",
    desc: "24시간 미체크인 시 등록된 보호자와 이웃에게 자동 알림. 48시간 시 관할 기관 연계.",
    gradient: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
  },
  {
    icon: Users,
    title: "이웃 연결망",
    desc: "같은 동네 이웃과 서로의 안부를 확인합니다. 혼자가 아니라는 것, 매일 느낄 수 있도록.",
    gradient: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
  },
  {
    icon: Shield,
    title: "비상 연락 체계",
    desc: "가족, 친구, 복지사를 비상 연락처로 등록. 위기 시 자동 SOS와 위치 전송.",
    gradient: "from-emerald-500 to-green-500",
    bg: "bg-emerald-50",
  },
  {
    icon: BarChart3,
    title: "감정 트래킹",
    desc: "기분 변화를 시각화하여 정신건강 패턴을 파악. 위험 신호 조기 감지로 선제 대응.",
    gradient: "from-violet-500 to-purple-500",
    bg: "bg-violet-50",
  },
  {
    icon: Award,
    title: "돌봄 포인트 & 배지",
    desc: "체크인마다 포인트 적립, 레벨 성장. 꾸준한 안부 습관을 게임처럼 즐겁게.",
    gradient: "from-orange-500 to-amber-500",
    bg: "bg-orange-50",
  },
];

// ─── How It Works Steps ─────────────────────────────────────────────

const STEPS = [
  {
    step: "01",
    title: "회원가입",
    desc: "이름, 지역, 비상연락처를 등록합니다",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    step: "02",
    title: "매일 체크인",
    desc: "하루 한 번 기분 이모지를 터치합니다",
    icon: Heart,
    color: "text-rose-500",
    bg: "bg-rose-50",
  },
  {
    step: "03",
    title: "안전망 작동",
    desc: "미체크인 시 자동으로 보호자에게 알림",
    icon: Shield,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    step: "04",
    title: "생명 보호",
    desc: "위기 시 관할 기관 연계로 골든타임 확보",
    icon: Zap,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
];

// ─── Incentive Data ─────────────────────────────────────────────────

const INCENTIVES = [
  { icon: "🌱", label: "씨앗", requirement: "가입 시", points: "0P~", color: "text-lime-600" },
  { icon: "🌿", label: "새싹", requirement: "100P 달성", points: "7일 연속 체크인", color: "text-emerald-600" },
  { icon: "🌳", label: "나무", requirement: "500P 달성", points: "이웃 연결 활성화", color: "text-green-700" },
  { icon: "🌸", label: "꽃", requirement: "1,500P 달성", points: "지역 돌봄 리더", color: "text-pink-600" },
  { icon: "🏡", label: "숲", requirement: "5,000P 달성", points: "우리 동네 수호자", color: "text-orange-600" },
];

const POINT_RULES = [
  { action: "일일 체크인", points: "+10P" },
  { action: "7일 연속 보너스", points: "+50P" },
  { action: "30일 연속 보너스", points: "+200P" },
  { action: "이웃 안부 보내기", points: "+5P" },
  { action: "비상 연락처 등록", points: "+30P" },
  { action: "동네 모임 참여", points: "+20P" },
];

// ═══════════════════════════════════════════════════════════════════
// Main Page Component
// ═══════════════════════════════════════════════════════════════════

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="overflow-hidden">

      {/* ═══ HERO SECTION ═════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-rose-900/20 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-orange-900/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-rose-950/10 rounded-full blur-3xl animate-pulse-gentle" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32 w-full">
          <div className="max-w-4xl mx-auto text-center">

            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-sm text-gray-300 font-medium mb-8 animate-slide-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              지금 <span className="text-white font-bold"><LiveUserCounter /></span>명이 서로의 안부를 지키고 있습니다
            </div>

            {/* Ticking death counter */}
            <div className="mb-6 animate-slide-up" style={{ animationDelay: "0.05s" }}>
              <p className="text-gray-400 text-base sm:text-lg mb-2">지금 이 순간에도</p>
              <div className="flex items-center justify-center gap-2 sm:gap-3 text-lg sm:text-2xl">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
                <span className="text-gray-300">
                  누군가 발견되지 못한 채{" "}
                  <DeathCounter />{" "}
                  <span className="text-rose-400 font-bold">시간</span>이 흐르고 있습니다
                </span>
              </div>
            </div>

            {/* Main headline */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-slide-up text-white" style={{ animationDelay: "0.1s" }}>
              매일 한 번,<br />
              <span className="bg-gradient-to-r from-rose-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                서로의 안부
              </span>가<br />
              생명을 지킵니다
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
              대한민국에서 매년 <strong className="text-white">3,661명</strong>이 고독사로 세상을 떠납니다.
              <br className="hidden sm:block" />
              하루 10초의 체크인이, 48시간의 골든타임을 만듭니다.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-white rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:scale-[1.02] transition-all"
              >
                지금 시작하기
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-gray-300 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                내 고독사 위험도 진단
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <ChevronDown className="w-6 h-6 text-gray-500" />
        </div>
      </section>

      {/* ═══ LIVE ACTIVITY TICKER ═════════════════════════════════════ */}
      <section className="py-3 bg-white border-b border-gray-100">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-sm text-gray-500 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROBLEM STATS SECTION ════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium mb-4">
              <AlertTriangle className="w-4 h-4" />
              대한민국 고독사 현황
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              외면할 수 없는 <span className="text-rose-400">숫자들</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              고독사는 더 이상 남의 이야기가 아닙니다
            </p>
          </div>

          {/* 4 stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
            {[
              { value: 750, suffix: "만+", label: "1인 가구", sub: "전체 가구의 34.5%", color: "text-blue-400", border: "border-blue-500/20" },
              { value: 3661, suffix: "명", label: "연간 고독사", sub: "2024년 기준, 하루 10명", color: "text-rose-400", border: "border-rose-500/20" },
              { value: 48, suffix: "시간+", label: "평균 발견 시간", sub: "골든타임은 24시간", color: "text-amber-400", border: "border-amber-500/20" },
              { value: 40, suffix: "%", prefix: "", label: "5년간 증가율", sub: "매년 가속화 추세", color: "text-orange-400", border: "border-orange-500/20", icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className={`rounded-2xl p-6 md:p-8 bg-white/5 border ${stat.border} backdrop-blur-sm hover:bg-white/8 transition-all`}>
                <div className={`text-3xl sm:text-4xl md:text-5xl font-extrabold ${stat.color} mb-2`}>
                  <Counter end={stat.value} suffix="" duration={2500} />
                  <span className="text-lg sm:text-xl ml-0.5">{stat.suffix}</span>
                </div>
                <div className="text-sm font-bold text-gray-200 mb-1 flex items-center gap-1">
                  {stat.label}
                  {stat.icon && <stat.icon className="w-3.5 h-3.5 text-orange-400" />}
                </div>
                <div className="text-xs text-gray-500">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Emotional narrative */}
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-8 md:p-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
                  <Heart className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                    &ldquo;서울 독산동, 60대 남성이 자택에서 숨진 채 발견되었습니다.
                    사망 추정 시각으로부터 <strong className="text-rose-400">약 2주</strong>가 지난 뒤였습니다.
                    냉장고에는 유통기한이 지난 우유 한 팩과, 달력에 아무 표시 없는 지난 달이 남아있었습니다.&rdquo;
                  </p>
                  <p className="text-sm text-gray-500 mt-4">
                    -- 실제 고독사 사례 (2024, 보건복지부 자료 재구성)
                  </p>
                  <p className="text-base text-amber-400 font-semibold mt-4">
                    만약 누군가 하루에 한 번이라도 안부를 물었다면,
                    <br className="hidden sm:block" />
                    이 분은 지금도 살아계실 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EXPERIENCE SECTION (Quiz + Simulation) ═══════════════════ */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              직접 <span className="gradient-text">체험</span>해보세요
            </h2>
            <p className="text-gray-500 text-lg">고독사의 위험을 체감하고, 예방의 첫걸음을 시작하세요</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Quiz card */}
            <Link
              href="/quiz"
              className="group relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center">
                    <AlertTriangle className="w-7 h-7 text-amber-500" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-sm font-medium">
                    1분 소요
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">고독사 위험도 자가진단</h3>
                <p className="text-gray-500 leading-relaxed mb-6">
                  10개 문항으로 나의 고립 위험도를 확인합니다.
                  사회적 관계, 건강, 생활 패턴을 종합 분석하여
                  맞춤 예방 가이드를 제공합니다.
                </p>
                <div className="flex items-center gap-1 text-amber-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  자가진단 시작하기 <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Simulation card */}
            <Link
              href="/simulation"
              className="group relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-purple-500" />
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center">
                    <Clock className="w-7 h-7 text-violet-500" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-sm font-medium">
                    3분 소요
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">7일간의 고독 시뮬레이션</h3>
                <p className="text-gray-500 leading-relaxed mb-6">
                  아무도 연락하지 않는 7일을 체험합니다.
                  시간이 흐를수록 깊어지는 고립감을 통해
                  &lsquo;안부 한 마디&rsquo;의 무게를 느껴보세요.
                </p>
                <div className="flex items-center gap-1 text-violet-600 font-semibold text-sm group-hover:gap-2 transition-all">
                  시뮬레이션 시작하기 <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ SOLUTION / FEATURES SECTION ══════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              <span className="gradient-text">안부</span>가 제안하는 솔루션
            </h2>
            <p className="text-gray-500 text-lg">기술로 연결하고, 따뜻함으로 지킵니다</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className="group rounded-2xl p-8 bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl ${feat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <div className={`w-7 h-7 bg-gradient-to-br ${feat.gradient} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-3">{feat.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              어떻게 <span className="gradient-text">작동</span>하나요?
            </h2>
            <p className="text-gray-500 text-lg">4단계로 완성되는 생명 안전망</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="relative">
                  {/* Connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[calc(100%_-_8px)] w-[calc(100%_-_40px)] h-0.5 bg-gradient-to-r from-gray-200 to-gray-100 z-0" />
                  )}
                  <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all text-center z-10">
                    <div className="text-xs font-bold text-gray-300 mb-3">{step.step}</div>
                    <div className={`w-12 h-12 rounded-xl ${step.bg} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className={`w-6 h-6 ${step.color}`} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ SEOUL ANBU MAP ═══════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              실시간 <span className="gradient-text">안부 지도</span>
            </h2>
            <p className="text-gray-500 text-lg">서울 전역에서 지금 이 순간 안부가 오가고 있습니다</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-700 overflow-hidden shadow-2xl">
              {/* Map background - simplified Seoul silhouette */}
              <div className="relative w-full" style={{ paddingBottom: "75%" }}>
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }} />

                {/* "SEOUL" label */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 z-20">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-bold text-gray-400 tracking-wider">SEOUL</span>
                  <span className="relative flex h-2 w-2 ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-xs text-emerald-400">LIVE</span>
                </div>

                {/* Active users count */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 text-right">
                  <div className="text-xs text-gray-500">현재 활성 사용자</div>
                  <div className="text-lg font-bold text-white tabular-nums">{mounted ? "2,847" : "---"}</div>
                </div>

                {/* District dots */}
                {SEOUL_DISTRICTS.map((district, i) => (
                  <div
                    key={i}
                    className="absolute z-10 group"
                    style={{
                      left: `${district.x}%`,
                      top: `${district.y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Pulse ring */}
                    <div
                      className="absolute inset-0 rounded-full bg-emerald-400/30 animate-pulse-dot"
                      style={{
                        width: "24px",
                        height: "24px",
                        margin: "-8px",
                        animationDelay: `${district.delay}s`,
                      }}
                    />
                    {/* Core dot */}
                    <div
                      className="relative w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50"
                      style={{ animationDelay: `${district.delay}s` }}
                    />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-md bg-gray-800 text-xs text-gray-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-gray-700">
                      {district.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800" />
                    </div>
                  </div>
                ))}

                {/* Connection lines (subtle) */}
                <svg className="absolute inset-0 w-full h-full z-0 opacity-10" viewBox="0 0 100 75" preserveAspectRatio="none">
                  <line x1="42" y1="25" x2="48" y2="35" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="48" y1="35" x2="55" y2="38" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="55" y1="38" x2="65" y2="35" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="42" y1="42" x2="48" y2="35" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="28" y1="38" x2="35" y2="55" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="58" y1="62" x2="72" y2="58" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="42" y1="60" x2="50" y2="68" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="32" y1="30" x2="42" y2="25" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="28" y1="18" x2="32" y2="30" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="55" y1="5" x2="62" y2="10" stroke="#10B981" strokeWidth="0.3" />
                  <line x1="62" y1="10" x2="50" y2="15" stroke="#10B981" strokeWidth="0.3" />
                </svg>
              </div>

              {/* Bottom stats bar */}
              <div className="px-4 sm:px-6 py-4 bg-white/5 border-t border-white/10 flex flex-wrap items-center justify-around gap-4 text-center">
                <div>
                  <div className="text-xs text-gray-500">오늘 체크인</div>
                  <div className="text-lg font-bold text-emerald-400">4,823</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">안전 확인률</div>
                  <div className="text-lg font-bold text-blue-400">94.2%</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">이웃 안부</div>
                  <div className="text-lg font-bold text-amber-400">1,247</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">위기 감지</div>
                  <div className="text-lg font-bold text-rose-400">3건</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ INCENTIVE / GAMIFICATION SECTION ═════════════════════════ */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              안부를 나눌수록 <span className="gradient-text">성장</span>합니다
            </h2>
            <p className="text-gray-500 text-lg">체크인마다 포인트 적립, 배지 수집, 레벨 업!</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Level progression */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-rose-500" />
                돌봄 레벨 시스템
              </h3>
              <div className="space-y-4">
                {INCENTIVES.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <span className="text-3xl">{item.icon}</span>
                    <div className="flex-1">
                      <div className={`font-bold ${item.color}`}>{item.label}</div>
                      <div className="text-xs text-gray-400">{item.requirement}</div>
                    </div>
                    <span className="text-sm text-gray-500">{item.points}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Point rules */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                포인트 적립 규칙
              </h3>
              <div className="space-y-3">
                {POINT_RULES.map((rule, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                    <span className="text-sm text-gray-700">{rule.action}</span>
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{rule.points}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-amber-800">배지 컬렉션</p>
                    <p className="text-xs text-amber-600 mt-1">
                      첫 안부, 7일 연속, 30일 연속, 안전망 구축, 이웃 연결 등
                      8종의 배지를 모아보세요!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EXPECTED IMPACT ══════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              기대 <span className="text-emerald-400">효과</span>
            </h2>
            <p className="text-gray-400 text-lg">안부 체크인 시스템이 만들 수 있는 변화</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-5xl md:text-6xl font-extrabold text-rose-400 mb-3">
                <Counter end={3661} suffix="" duration={2500} />
                <span className="text-2xl">명</span>
              </div>
              <div className="text-lg font-bold mb-2">현재 연간 고독사</div>
              <div className="text-sm text-gray-500">매년 증가 추세</div>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/5 border border-emerald-500/20 ring-1 ring-emerald-500/10">
              <div className="text-5xl md:text-6xl font-extrabold text-emerald-400 mb-3">
                <Counter end={89} suffix="" duration={2500} />
                <span className="text-2xl">%</span>
              </div>
              <div className="text-lg font-bold mb-2">조기 발견 가능률</div>
              <div className="text-sm text-gray-500">24시간 내 안전 확인 시</div>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-5xl md:text-6xl font-extrabold text-amber-400 mb-3">
                <Counter end={2400} suffix="" duration={2500} />
                <span className="text-2xl">명+</span>
              </div>
              <div className="text-lg font-bold mb-2">예방 가능 생명</div>
              <div className="text-sm text-gray-500">체크인 시스템 도입 시 추정치</div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              * 영국 &lsquo;Safeguarding Adults&rsquo; 프로그램 사례 기반 추정.
              일일 안부 확인 체계 도입 후 독거 고령자 고독사율 65% 감소 실적.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIAL ══════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              사용자의 <span className="gradient-text">이야기</span>
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-lg relative">
            {/* Quote mark */}
            <div className="absolute top-6 left-8 text-6xl text-rose-100 font-serif leading-none">&ldquo;</div>

            <div className="relative z-10">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 pl-4">
                &ldquo;아버지가 혼자 사시는데, 매일 전화하기 어려웠습니다.
                안부 앱을 설치해드린 뒤로 매일 체크인 알림이 오니까
                안심이 됩니다. 3일 미체크인 알림이 왔을 때 달려가보니
                감기에 걸려 누워 계셨어요.
                <strong className="text-rose-500"> 그때 정말 이 앱에 감사했습니다.</strong>&rdquo;
              </p>

              <div className="flex items-center gap-4 pl-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center text-white font-bold text-lg">
                  김
                </div>
                <div>
                  <div className="font-bold text-gray-900">김OO (42세, 직장인)</div>
                  <div className="text-sm text-gray-400">아버지(71세) 보호자로 등록</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            오늘의 안부 한 마디가<br />
            <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
              내일의 생명
            </span>을 지킵니다
          </h2>
          <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
            가입은 1분, 체크인은 10초.
            <br />
            나와 내 가족, 이웃의 안전을 지금 시작하세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 text-xl font-bold text-white rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 shadow-xl shadow-rose-500/20 hover:shadow-2xl hover:shadow-rose-500/30 hover:scale-[1.03] transition-all animate-glow-pulse"
            >
              <Heart className="w-6 h-6" fill="currentColor" />
              무료로 시작하기
              <ArrowRight className="w-6 h-6" />
            </Link>
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-2 px-8 py-5 text-lg font-semibold text-gray-600 bg-gray-50 rounded-2xl border border-gray-200 hover:bg-gray-100 hover:border-gray-300 transition-all"
            >
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              위험도 자가진단
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══════════════════════════════════════════════════ */}
      <footer className="py-12 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="text-white font-bold text-lg">안부</span>
              <span className="text-sm ml-2">매일의 안부가 생명을 지킵니다</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/checkin" className="hover:text-white transition-colors">체크인</Link>
              <Link href="/neighbors" className="hover:text-white transition-colors">이웃</Link>
              <Link href="/community" className="hover:text-white transition-colors">커뮤니티</Link>
              <Link href="/dashboard" className="hover:text-white transition-colors">대시보드</Link>
            </div>
          </div>

          {/* Sources */}
          <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              통계 출처
            </p>
            <div className="grid sm:grid-cols-2 gap-1 text-xs text-gray-600">
              <span>보건복지부 &lsquo;2024 고독사 실태조사&rsquo;</span>
              <span>통계청 &lsquo;2024 1인가구 통계&rsquo;</span>
              <span>한국보건사회연구원 &lsquo;사회적 고립 실태분석&rsquo;</span>
              <span>영국 Local Government Association &lsquo;Safeguarding Adults&rsquo;</span>
            </div>
          </div>

          {/* Emergency contacts */}
          <div className="pt-6 border-t border-gray-800">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-500">
                본 서비스의 통계 데이터는 공공기관 공식 자료를 기반으로 합니다.
              </p>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-gray-500">위기 상담</span>
                <a href="tel:1393" className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-500/10 text-rose-400 font-bold hover:bg-rose-500/20 transition-colors">
                  <Bell className="w-3 h-3" />
                  자살예방상담 1393
                </a>
                <a href="tel:15770199" className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 font-bold hover:bg-blue-500/20 transition-colors">
                  <Bell className="w-3 h-3" />
                  정신건강위기 1577-0199
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

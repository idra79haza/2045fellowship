"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Heart, ArrowRight, RotateCcw, Sun, Moon, CloudRain, Battery, BatteryLow, Smartphone, Thermometer } from "lucide-react";

/* ────────────────────────────────────────────────────────────
   Types
   ──────────────────────────────────────────────────────────── */

interface Choice {
  text: string;
  isolation: number;
  next: string;
  emotion: "hope" | "risk" | "neutral";
}

interface DayEvent {
  id: string;
  day: number;
  time: string;
  icon: typeof Sun;
  title: string;
  narrative: string;
  mood: string;
  ambientCue: string;
  battery: number;
  notifications: number;
  temperature: string;
  choices: Choice[];
}

interface AnbuTimelineStep {
  day: string;
  action: string;
  result: string;
  color: string;
}

/* ────────────────────────────────────────────────────────────
   Story Data
   ──────────────────────────────────────────────────────────── */

const STORY: DayEvent[] = [
  {
    id: "d1-morning",
    day: 1,
    time: "오전 8:00",
    icon: Sun,
    title: "평범한 월요일 아침",
    narrative:
      "알람 없이 눈이 떠졌습니다.\n\n조용한 원룸. 천장의 얼룩을 세어봅니다.\n오늘도 예정된 일은 없습니다.\n\n창밖으로 출근하는 사람들이 보입니다.\n구두 소리, 차 소리, 누군가의 웃음소리...\n\n냉장고엔 어제 시킨 치킨이 조금 남아있네요.",
    mood: "😐",
    ambientCue: "[바깥에서 새 소리가 들린다]",
    battery: 87,
    notifications: 3,
    temperature: "18°C",
    choices: [
      { text: "편의점에 가서 아침을 산다", isolation: 0, next: "d1-afternoon", emotion: "hope" },
      { text: "남은 치킨을 먹고 누워있는다", isolation: 2, next: "d1-afternoon", emotion: "risk" },
    ],
  },
  {
    id: "d1-afternoon",
    day: 1,
    time: "오후 3:00",
    icon: Sun,
    title: "나른한 오후",
    narrative:
      "핸드폰을 봅니다. 카톡은 광고 메시지뿐.\n\n뉴스를 보다가 유튜브를 틀었습니다.\n추천 영상이 끝없이 이어집니다.\n시간이 녹아 사라지는 것 같습니다.\n\n어머니에게 전화할까 생각하다가,\n'뭐 별일 없겠지' 하고 넘깁니다.\n\n별일이 없다는 건 다행일까요, 슬픈 걸까요.",
    mood: "😶",
    ambientCue: "[시계 초침 소리만 울린다]",
    battery: 64,
    notifications: 1,
    temperature: "21°C",
    choices: [
      { text: "어머니에게 전화한다", isolation: -1, next: "d2-morning", emotion: "hope" },
      { text: "그냥 영상이나 더 본다", isolation: 3, next: "d2-morning", emotion: "risk" },
    ],
  },
  {
    id: "d2-morning",
    day: 2,
    time: "오전 10:00",
    icon: CloudRain,
    title: "비 오는 화요일",
    narrative:
      "비가 옵니다.\n밖에 나갈 이유가 더 없어졌습니다.\n\n택배가 왔지만 현관 앞에 놓여있을 뿐,\n아무도 초인종을 누르지 않습니다.\n\n마지막으로 사람과 대화한 게 언제였는지\n생각해봅니다.\n\n...기억이 나지 않습니다.",
    mood: "😔",
    ambientCue: "[빗소리... 간간이 천둥]",
    battery: 41,
    notifications: 0,
    temperature: "14°C",
    choices: [
      { text: "동네 카페에라도 간다", isolation: 0, next: "d3-morning", emotion: "hope" },
      { text: "오늘은 하루종일 집에 있는다", isolation: 3, next: "d3-morning", emotion: "risk" },
    ],
  },
  {
    id: "d3-morning",
    day: 3,
    time: "오전 7:00",
    icon: Sun,
    title: "수요일, 미세한 변화",
    narrative:
      "새벽에 두통이 와서 잠을 설쳤습니다.\n\n약을 먹으려는데 진통제가 떨어졌습니다.\n빈 약통을 한참 바라봅니다.\n\n몸이 좀 무겁지만 약국에 가야 하나...\n그냥 버틸까...\n\n거울 속 얼굴이 낯설어 보입니다.",
    mood: "🤕",
    ambientCue: "[적막...]",
    battery: 28,
    notifications: 0,
    temperature: "16°C",
    choices: [
      { text: "약국에 가서 약도 사고 바람도 쐰다", isolation: -1, next: "d4-morning", emotion: "hope" },
      { text: "좀 쉬면 나아지겠지, 그냥 눕는다", isolation: 4, next: "d4-morning", emotion: "risk" },
    ],
  },
  {
    id: "d4-morning",
    day: 4,
    time: "오전 11:00",
    icon: CloudRain,
    title: "목요일, 점점 무거워지는 몸",
    narrative:
      "두통이 심해졌습니다.\n몸에서 열이 나는 것 같기도 합니다.\n\n냉장고는 텅 비었고,\n배달을 시킬까 하다가 귀찮습니다.\n\n핸드폰 배터리가 12%인데,\n충전기가 침대 밑으로 굴러 들어갔습니다.\n\n손을 뻗어볼까, 그냥 눈을 감을까.",
    mood: "🤒",
    ambientCue: "[거친 숨소리... 시계가 멈춘 것 같다]",
    battery: 12,
    notifications: 0,
    temperature: "11°C",
    choices: [
      { text: "119에 전화한다", isolation: -5, next: "d4-good", emotion: "hope" },
      { text: "좀 더 자면 괜찮아지겠지...", isolation: 5, next: "d5-morning", emotion: "risk" },
    ],
  },
  {
    id: "d4-good",
    day: 4,
    time: "오후 2:00",
    icon: Sun,
    title: "다행히 도움을 요청했습니다",
    narrative:
      "구급대원이 도착했습니다.\n탈수와 고열이었습니다.\n\n\"혼자 사세요? 비상 연락처 알려주세요.\"\n\n하지만 당장 전화할 사람이 떠오르지 않습니다.\n\n병원에서 수액을 맞으며 생각합니다.\n만약 전화를 안 했다면...?\n만약 배터리가 먼저 나갔다면...?",
    mood: "😮‍💨",
    ambientCue: "[병원의 희미한 기계음... 사람들의 발소리]",
    battery: 3,
    notifications: 0,
    temperature: "24°C",
    choices: [
      { text: "결과 보기", isolation: 0, next: "ending-good", emotion: "neutral" },
    ],
  },
  {
    id: "d5-morning",
    day: 5,
    time: "???",
    icon: Moon,
    title: "금요일... 인가?",
    narrative:
      "시간 감각을 잃었습니다.\n핸드폰은 꺼져 있습니다.\n\n물을 마시려고 일어나는데\n어지러워서 주저앉았습니다.\n\n복도에서 이웃의 발소리가 들립니다.\n\n소리를 지르고 싶지만,\n목소리가 나오지 않습니다.\n\n발소리가 멀어져 갑니다.",
    mood: "😰",
    ambientCue: "[...아무 소리도 들리지 않는다]",
    battery: 0,
    notifications: 0,
    temperature: "?°C",
    choices: [
      { text: "간신히 현관문을 두드린다", isolation: 0, next: "d5-knock", emotion: "hope" },
      { text: "조금만 더 쉬면...", isolation: 5, next: "d6-morning", emotion: "risk" },
    ],
  },
  {
    id: "d5-knock",
    day: 5,
    time: "오후",
    icon: Sun,
    title: "이웃이 문을 열었습니다",
    narrative:
      "\"어머, 괜찮으세요?!\"\n\n이웃 아주머니가 놀라서 119에 전화합니다.\n5일 만에 처음 듣는 사람의 목소리입니다.\n\n눈물이 나옵니다.\n소리를 내어 울 수가 없습니다.\n\n만약 문을 두드리지 않았다면,\n만약 이웃이 그 시간에 지나가지 않았다면...\n\n이것은 운이었습니다.",
    mood: "😢",
    ambientCue: "[먼 곳에서 사이렌 소리가 들려온다]",
    battery: 0,
    notifications: 0,
    temperature: "15°C",
    choices: [
      { text: "결과 보기", isolation: 0, next: "ending-close", emotion: "neutral" },
    ],
  },
  {
    id: "d6-morning",
    day: 6,
    time: "?",
    icon: Moon,
    title: "토요일",
    narrative:
      "...\n\n\n\n의식이 희미합니다.\n\n\n\n우편함에 전단지가 쌓이고 있습니다.\n\n택배 기사가 벨을 눌렀지만\n응답이 없자 떠납니다.\n\n이웃은 \"원래 조용한 사람\"이라고 생각합니다.\n\n\n\n아무도 이상하다고 느끼지 않습니다.",
    mood: "",
    ambientCue: "",
    battery: 0,
    notifications: 0,
    temperature: "",
    choices: [
      { text: "...", isolation: 10, next: "ending-bad", emotion: "neutral" },
    ],
  },
];

/* ────────────────────────────────────────────────────────────
   Endings
   ──────────────────────────────────────────────────────────── */

const ANBU_TIMELINE: AnbuTimelineStep[] = [
  { day: "Day 1", action: "안부 체크인 완료", result: "안전 확인", color: "text-green-400" },
  { day: "Day 2", action: "체크인 미응답", result: "12시간 후 리마인더 발송", color: "text-amber-400" },
  { day: "Day 3", action: "24시간 미체크인", result: "보호자에게 자동 알림", color: "text-orange-400" },
  { day: "Day 4", action: "보호자 방문 확인", result: "구조 및 병원 이송", color: "text-red-400" },
];

const ENDINGS = {
  "ending-good": {
    title: "당신은 4일 만에 도움을 받았습니다",
    subtitle: "스스로 119에 전화할 수 있었기에 가능했습니다.",
    message:
      "하지만 만약 의식이 없었다면?\n핸드폰이 꺼져 있었다면?\n\n아무도 당신의 부재를 눈치채지 못했을 것입니다.",
    color: "text-amber-400",
    borderColor: "border-amber-500/30",
    bgGlow: "rgba(245, 158, 11, 0.08)",
    savedDay: 4,
  },
  "ending-close": {
    title: "당신은 5일 만에 발견되었습니다",
    subtitle: "우연히 지나간 이웃 덕분이었습니다.",
    message:
      "이것은 '운'이었습니다.\n\n만약 이웃이 그 시간에 지나가지 않았다면,\n만약 현관문을 두드릴 힘조차 없었다면,\n\n결과는 달랐을 것입니다.",
    color: "text-orange-400",
    borderColor: "border-orange-500/30",
    bgGlow: "rgba(249, 115, 22, 0.08)",
    savedDay: 5,
  },
  "ending-bad": {
    title: "발견되지 않았습니다",
    subtitle: "",
    message: "",
    color: "text-red-500",
    borderColor: "border-red-500/30",
    bgGlow: "rgba(239, 68, 68, 0.05)",
    savedDay: -1,
  },
};

const BAD_ENDING_LINES = [
  "",
  "아무도 오지 않았습니다.",
  "",
  "",
  "우편함에 전단지가 쌓여갑니다.",
  "",
  "관리비 고지서가 밀립니다.",
  "",
  "이웃은 \"원래 조용한 사람\"이라고 말합니다.",
  "",
  "",
  "",
  "그리고",
  "",
  "",
  "",
  "수 주가 지나서야",
  "",
  "발견되었습니다.",
];

const BAD_ENDING_STATS = [
  { label: "연간 고독사 사망자", value: "3,378명", sub: "2023년 기준" },
  { label: "평균 발견까지 걸리는 시간", value: "4.2일", sub: "사회적 고립 심할수록 길어짐" },
  { label: "1인 가구 비율", value: "34.5%", sub: "약 750만 가구" },
  { label: "사회적 고립 위험군", value: "약 230만 명", sub: "보건복지부 추정" },
];

/* ────────────────────────────────────────────────────────────
   Typewriter Hook
   ──────────────────────────────────────────────────────────── */

function useTypewriter(text: string, speed: number = 30, trigger: boolean = true) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!trigger) return;
    setDisplayed("");
    setDone(false);
    indexRef.current = 0;

    const interval = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current >= text.length) {
        setDisplayed(text);
        setDone(true);
        clearInterval(interval);
      } else {
        setDisplayed(text.slice(0, indexRef.current));
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, trigger]);

  const skip = () => {
    setDisplayed(text);
    setDone(true);
  };

  return { displayed, done, skip };
}

/* ────────────────────────────────────────────────────────────
   Heartbeat Pulse Component
   ──────────────────────────────────────────────────────────── */

function HeartbeatPulse({ isolation }: { isolation: number }) {
  const [beat, setBeat] = useState(false);
  const normalizedIsolation = Math.min(Math.max(isolation / 30, 0), 1);
  // Pulse interval: 800ms at 0 isolation -> 2400ms at max isolation
  const interval = 800 + normalizedIsolation * 1600;

  useEffect(() => {
    const timer = setInterval(() => {
      setBeat(true);
      setTimeout(() => setBeat(false), 200);
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  const heartColor =
    normalizedIsolation > 0.7
      ? "rgb(239, 68, 68)"
      : normalizedIsolation > 0.4
      ? "rgb(249, 115, 22)"
      : "rgb(34, 197, 94)";

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center">
        {/* Outer glow */}
        <div
          className="absolute rounded-full transition-all duration-200"
          style={{
            width: beat ? "32px" : "24px",
            height: beat ? "32px" : "24px",
            backgroundColor: heartColor,
            opacity: beat ? 0.3 : 0.1,
            filter: "blur(4px)",
          }}
        />
        {/* Heart icon */}
        <Heart
          className="relative z-10 transition-all duration-200"
          style={{
            width: beat ? "20px" : "16px",
            height: beat ? "20px" : "16px",
            color: heartColor,
            fill: heartColor,
          }}
        />
      </div>

      {/* ECG line visualization */}
      <div className="flex-1 h-8 flex items-center overflow-hidden">
        <svg viewBox="0 0 200 40" className="w-full h-full" preserveAspectRatio="none">
          <polyline
            points={
              beat
                ? "0,20 30,20 40,20 50,5 55,35 60,15 65,25 70,20 200,20"
                : "0,20 200,20"
            }
            fill="none"
            stroke={heartColor}
            strokeWidth="1.5"
            opacity={beat ? 0.8 : 0.3}
            className="transition-all duration-150"
          />
        </svg>
      </div>

      {/* BPM label */}
      <span
        className="text-xs font-mono tabular-nums min-w-[4rem] text-right"
        style={{ color: heartColor, opacity: 0.7 }}
      >
        {Math.round(60000 / interval)} BPM
      </span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Phone Status Bar Component
   ──────────────────────────────────────────────────────────── */

function PhoneStatusBar({
  battery,
  notifications,
  temperature,
}: {
  battery: number;
  notifications: number;
  temperature: string;
}) {
  const BatteryIcon = battery <= 15 ? BatteryLow : Battery;
  const batteryColor =
    battery <= 0
      ? "text-gray-700"
      : battery <= 15
      ? "text-red-500"
      : battery <= 30
      ? "text-amber-500"
      : "text-gray-500";

  return (
    <div className="flex items-center justify-between text-xs text-gray-600 bg-gray-900/50 rounded-xl px-4 py-2 border border-gray-800/50 backdrop-blur-sm">
      {/* Left: notifications */}
      <div className="flex items-center gap-1.5">
        <Smartphone className="w-3.5 h-3.5" />
        {notifications > 0 ? (
          <span className="text-gray-400">알림 {notifications}건</span>
        ) : (
          <span className="text-gray-700">알림 없음</span>
        )}
      </div>

      {/* Center: temperature */}
      {temperature && (
        <div className="flex items-center gap-1">
          <Thermometer className="w-3 h-3 text-gray-600" />
          <span className="text-gray-500">{temperature}</span>
        </div>
      )}

      {/* Right: battery */}
      <div className={`flex items-center gap-1 ${batteryColor}`}>
        <BatteryIcon className="w-4 h-4" />
        <span className="font-mono tabular-nums">
          {battery > 0 ? `${battery}%` : "꺼짐"}
        </span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Anbu Comparison Timeline Component
   ──────────────────────────────────────────────────────────── */

function AnbuTimeline({ savedDay }: { savedDay: number }) {
  const [visibleSteps, setVisibleSteps] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleSteps((prev) => {
        if (prev >= ANBU_TIMELINE.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-0">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
        <Heart className="w-5 h-5 text-primary-400" fill="currentColor" />
        만약 안부가 있었다면
      </h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-800" />

        <div className="space-y-4">
          {ANBU_TIMELINE.map((step, i) => {
            const visible = i < visibleSteps;
            const isSavePoint = savedDay > 0 && i === 3;
            return (
              <div
                key={i}
                className="relative pl-10 transition-all duration-500"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-20px)",
                }}
              >
                {/* Dot */}
                <div
                  className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full border-2 transition-colors duration-300"
                  style={{
                    borderColor: visible ? (isSavePoint ? "#22c55e" : "#6366f1") : "#374151",
                    backgroundColor: visible ? (isSavePoint ? "#22c55e" : "#6366f1") : "transparent",
                  }}
                />

                <div className="text-xs text-gray-500 mb-0.5">{step.day}</div>
                <div className="text-sm text-gray-300">{step.action}</div>
                <div className={`text-sm font-semibold ${step.color}`}>
                  → {step.result}
                </div>

                {isSavePoint && visible && (
                  <div className="mt-2 text-xs text-green-400/80 font-medium bg-green-400/10 inline-block px-2 py-1 rounded">
                    {savedDay}일 만에 발견 → 안부가 있었다면 2일 만에 구조
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Without vs With Comparison
   ──────────────────────────────────────────────────────────── */

function ComparisonBlock({ savedDay }: { savedDay: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(t);
  }, []);

  const withoutLabel =
    savedDay < 0
      ? "발견되지 않음"
      : savedDay === 4
      ? "4일 만에 스스로 구조 요청"
      : "5일 만에 우연히 발견";

  const withoutColor =
    savedDay < 0 ? "text-red-400" : savedDay === 4 ? "text-amber-400" : "text-orange-400";

  return (
    <div
      className="grid grid-cols-2 gap-3 transition-all duration-700"
      style={{ opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(16px)" }}
    >
      {/* Without 안부 */}
      <div className="bg-gray-900/80 rounded-xl p-4 border border-red-500/20">
        <div className="text-xs text-red-400/60 font-semibold uppercase tracking-wider mb-2">
          안부 없이
        </div>
        <div className={`text-sm font-bold ${withoutColor} mb-1`}>{withoutLabel}</div>
        <div className="text-xs text-gray-600 leading-relaxed">
          {savedDay < 0
            ? "아무도 이상하다고 느끼지 못함"
            : savedDay === 4
            ? "의식이 있어 전화 가능했음"
            : "이웃이 우연히 지나감"}
        </div>
      </div>

      {/* With 안부 */}
      <div className="bg-gray-900/80 rounded-xl p-4 border border-green-500/30">
        <div className="text-xs text-green-400/60 font-semibold uppercase tracking-wider mb-2">
          안부와 함께
        </div>
        <div className="text-sm font-bold text-green-400 mb-1">2일 만에 구조</div>
        <div className="text-xs text-gray-500 leading-relaxed">
          24시간 미체크인 시 보호자 자동 알림
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Bad Ending Sequence Component
   ──────────────────────────────────────────────────────────── */

function BadEndingSequence({ onComplete }: { onComplete: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [phase, setPhase] = useState<"narrative" | "stats" | "done">("narrative");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "narrative") return;
    if (lineIndex >= BAD_ENDING_LINES.length) {
      setTimeout(() => {
        setPhase("stats");
        onComplete();
      }, 1500);
      return;
    }
    const currentLine = BAD_ENDING_LINES[lineIndex];
    const delay = currentLine === "" ? 800 : 1200;
    const timer = setTimeout(() => setLineIndex((p) => p + 1), delay);
    return () => clearTimeout(timer);
  }, [lineIndex, phase, onComplete]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lineIndex]);

  return (
    <div className="min-h-[60vh] flex flex-col justify-center">
      {phase === "narrative" && (
        <div
          ref={containerRef}
          className="max-h-[60vh] overflow-hidden space-y-1 text-center"
        >
          {BAD_ENDING_LINES.slice(0, lineIndex).map((line, i) => (
            <p
              key={i}
              className="text-gray-500 text-lg animate-fade-in"
              style={{
                animationDelay: "0s",
                color:
                  i > BAD_ENDING_LINES.length - 5
                    ? "rgb(239, 68, 68)"
                    : i > BAD_ENDING_LINES.length - 8
                    ? "rgb(156, 163, 175)"
                    : "rgb(107, 114, 128)",
              }}
            >
              {line || "\u00A0"}
            </p>
          ))}
        </div>
      )}

      {phase === "stats" && (
        <div className="animate-slide-up space-y-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-red-500 text-center mb-2">
            발견되지 않았습니다
          </h2>
          <p className="text-center text-gray-500 text-lg mb-8">
            이것이 매년 3,378명에게 일어나는 현실입니다.
          </p>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-3">
            {BAD_ENDING_STATS.map((stat, i) => (
              <div
                key={i}
                className="bg-gray-900/80 rounded-xl p-4 border border-red-500/10 animate-slide-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="text-2xl font-extrabold text-red-400 mb-1">{stat.value}</div>
                <div className="text-xs font-semibold text-gray-400 mb-0.5">{stat.label}</div>
                <div className="text-xs text-gray-600">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ════════════════════════════════════════════════════════════ */

export default function SimulationPage() {
  const [phase, setPhase] = useState<"intro" | "play" | "ending">("intro");
  const [currentEventId, setCurrentEventId] = useState("d1-morning");
  const [isolation, setIsolation] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [endingKey, setEndingKey] = useState<keyof typeof ENDINGS>("ending-good");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [badEndingDone, setBadEndingDone] = useState(false);
  const [showEndingContent, setShowEndingContent] = useState(false);

  // Intro typewriter
  const [introStep, setIntroStep] = useState(0);

  const currentEvent = STORY.find((e) => e.id === currentEventId);

  // Typewriter for narrative text
  const narrativeReady = phase === "play" && !isTransitioning && !!currentEvent;
  const { displayed: typedNarrative, done: narrativeDone, skip: skipNarrative } = useTypewriter(
    currentEvent?.narrative ?? "",
    30,
    narrativeReady
  );

  // Show choices after narrative is typed
  useEffect(() => {
    if (narrativeDone && phase === "play") {
      const t = setTimeout(() => setShowChoices(true), 400);
      return () => clearTimeout(t);
    }
    setShowChoices(false);
  }, [narrativeDone, phase, currentEventId]);

  // Progressive darkening: background shifts from gray-950 toward pure black
  const normalizedIsolation = Math.min(Math.max(isolation / 30, 0), 1);
  const bgBrightness = Math.round(12 - normalizedIsolation * 12); // 12 -> 0
  const textDimming = 1 - normalizedIsolation * 0.25; // 1.0 -> 0.75

  const handleChoice = (choice: Choice) => {
    setIsTransitioning(true);
    setShowChoices(false);
    setIsolation((prev) => prev + choice.isolation);
    setHistory((prev) => [...prev, currentEventId]);

    setTimeout(() => {
      if (choice.next.startsWith("ending-")) {
        setEndingKey(choice.next as keyof typeof ENDINGS);
        setPhase("ending");
        if (choice.next !== "ending-bad") {
          setTimeout(() => setShowEndingContent(true), 100);
        }
      } else {
        setCurrentEventId(choice.next);
      }
      setIsTransitioning(false);
    }, 800);
  };

  const restart = () => {
    setPhase("intro");
    setCurrentEventId("d1-morning");
    setIsolation(0);
    setHistory([]);
    setIsTransitioning(false);
    setShowChoices(false);
    setBadEndingDone(false);
    setShowEndingContent(false);
    setIntroStep(0);
  };

  const ending = ENDINGS[endingKey];

  // ── Intro animation steps ──
  useEffect(() => {
    if (phase !== "intro") return;
    if (introStep < 4) {
      const delays = [0, 600, 1200, 1800];
      const t = setTimeout(() => setIntroStep((p) => p + 1), delays[introStep] || 600);
      return () => clearTimeout(t);
    }
  }, [phase, introStep]);

  /* ──────────────────────────────────────────────────────
     RENDER
     ────────────────────────────────────────────────────── */

  return (
    <div
      className="min-h-screen transition-colors duration-1000 relative overflow-hidden"
      style={{
        backgroundColor: phase === "play" || phase === "ending"
          ? `rgb(${bgBrightness}, ${bgBrightness}, ${Math.round(bgBrightness * 1.1)})`
          : "rgb(3, 7, 18)",
        color: `rgba(255, 255, 255, ${textDimming})`,
      }}
    >
      {/* Ambient vignette overlay for immersion */}
      {(phase === "play" || phase === "ending") && (
        <div
          className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
          style={{
            background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${0.3 + normalizedIsolation * 0.5}) 100%)`,
          }}
        />
      )}

      {/* ─── INTRO ─── */}
      {phase === "intro" && (
        <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
          <div className="max-w-lg text-center">
            {/* Door emoji */}
            <div
              className="text-7xl mb-8 transition-all duration-700"
              style={{
                opacity: introStep >= 1 ? 1 : 0,
                transform: introStep >= 1 ? "scale(1)" : "scale(0.5)",
              }}
            >
              🚪
            </div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 transition-all duration-700"
              style={{
                opacity: introStep >= 2 ? 1 : 0,
                transform: introStep >= 2 ? "translateY(0)" : "translateY(20px)",
              }}
            >
              7일간의
              <br />
              <span className="text-red-400">고독</span>
            </h1>

            {/* Description */}
            <div
              className="transition-all duration-700"
              style={{
                opacity: introStep >= 3 ? 1 : 0,
                transform: introStep >= 3 ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <p className="text-gray-400 text-lg mb-3 leading-relaxed">
                당신은 서울에 혼자 사는 1인 가구입니다.
                <br />
                앞으로 7일간, 당신의 선택이
                <br />
                운명을 결정합니다.
              </p>

              <p className="text-gray-600 text-sm mb-10">
                인터랙티브 체험 · 약 3분 소요
              </p>
            </div>

            {/* CTA */}
            <div
              className="transition-all duration-700"
              style={{
                opacity: introStep >= 4 ? 1 : 0,
                transform: introStep >= 4 ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <button
                onClick={() => setPhase("play")}
                className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl bg-white text-gray-900 hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
              >
                체험 시작
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-4 mt-6">
                <Link
                  href="/"
                  className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
                >
                  안부 서비스
                </Link>
                <Link
                  href="/quiz"
                  className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
                >
                  자가진단 퀴즈
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── PLAY ─── */}
      {phase === "play" && currentEvent && (
        <div className="min-h-screen flex items-center justify-center px-4 py-8 relative z-10">
          <div
            className={`w-full max-w-xl transition-all duration-700 ${
              isTransitioning ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
            }`}
          >
            {/* Phone Status Bar */}
            <div className="mb-4 animate-fade-in">
              <PhoneStatusBar
                battery={currentEvent.battery}
                notifications={currentEvent.notifications}
                temperature={currentEvent.temperature}
              />
            </div>

            {/* Day Progress Bar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1 flex-1">
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <div
                    key={d}
                    className="flex-1 h-1.5 rounded-full transition-all duration-500"
                    style={{
                      backgroundColor:
                        d < currentEvent.day
                          ? `rgba(239, 68, 68, ${0.5 + (d / 7) * 0.5})`
                          : d === currentEvent.day
                          ? "#ef4444"
                          : `rgba(55, 65, 81, ${1 - normalizedIsolation * 0.5})`,
                    }}
                  />
                ))}
              </div>
              <span
                className="text-sm font-mono tabular-nums"
                style={{ color: `rgba(107, 114, 128, ${textDimming})` }}
              >
                DAY {currentEvent.day}
              </span>
            </div>

            {/* Time & Weather */}
            <div className="flex items-center gap-2 text-sm mb-2">
              <currentEvent.icon
                className="w-4 h-4"
                style={{
                  color:
                    currentEvent.icon === Moon
                      ? "rgb(148, 163, 184)"
                      : currentEvent.icon === CloudRain
                      ? "rgb(148, 163, 184)"
                      : "rgb(250, 204, 21)",
                  opacity: textDimming,
                }}
              />
              <span style={{ color: `rgba(107, 114, 128, ${textDimming})` }}>
                {currentEvent.time}
              </span>
              {currentEvent.mood && (
                <span className="ml-auto text-2xl">{currentEvent.mood}</span>
              )}
            </div>

            {/* Ambient Sound Cue */}
            {currentEvent.ambientCue && (
              <div
                className="text-xs mb-4 italic"
                style={{ color: `rgba(75, 85, 99, ${textDimming * 0.8})` }}
              >
                {currentEvent.ambientCue}
              </div>
            )}

            {/* Title */}
            <h2
              className="text-2xl sm:text-3xl font-bold mb-6"
              style={{ opacity: textDimming }}
            >
              {currentEvent.title}
            </h2>

            {/* Narrative with typewriter effect */}
            <div
              className="rounded-2xl p-5 sm:p-6 border mb-6 cursor-pointer min-h-[200px]"
              style={{
                backgroundColor: `rgba(17, 24, 39, ${0.6 + normalizedIsolation * 0.4})`,
                borderColor: `rgba(55, 65, 81, ${0.5 - normalizedIsolation * 0.3})`,
              }}
              onClick={() => !narrativeDone && skipNarrative()}
            >
              <p
                className="leading-relaxed whitespace-pre-line text-base sm:text-lg"
                style={{ color: `rgba(209, 213, 219, ${textDimming})` }}
              >
                {typedNarrative}
                {!narrativeDone && (
                  <span className="inline-block w-0.5 h-5 ml-0.5 align-text-bottom bg-gray-400 animate-pulse" />
                )}
              </p>
              {!narrativeDone && (
                <p className="text-xs text-gray-700 mt-3 text-right">탭하여 건너뛰기</p>
              )}
            </div>

            {/* Heartbeat Isolation Meter */}
            <div className="mb-6">
              <div
                className="flex items-center justify-between text-xs mb-2"
                style={{ color: `rgba(107, 114, 128, ${textDimming * 0.7})` }}
              >
                <span>연결됨</span>
                <span>고립</span>
              </div>

              {/* Meter bar */}
              <div
                className="w-full rounded-full h-1.5 mb-3"
                style={{ backgroundColor: `rgba(31, 41, 55, ${0.5 + normalizedIsolation * 0.5})` }}
              >
                <div
                  className="h-1.5 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${Math.min(Math.max(normalizedIsolation * 100, 3), 100)}%`,
                    background:
                      normalizedIsolation > 0.7
                        ? "linear-gradient(90deg, #F59E0B, #EF4444)"
                        : normalizedIsolation > 0.4
                        ? "linear-gradient(90deg, #22C55E, #F59E0B)"
                        : "#22C55E",
                  }}
                />
              </div>

              {/* Heartbeat */}
              <HeartbeatPulse isolation={isolation} />
            </div>

            {/* Choices with emotion indicators */}
            <div
              className="space-y-3 transition-all duration-500"
              style={{
                opacity: showChoices ? 1 : 0,
                transform: showChoices ? "translateY(0)" : "translateY(12px)",
                pointerEvents: showChoices ? "auto" : "none",
              }}
            >
              <p
                className="text-sm mb-2"
                style={{ color: `rgba(107, 114, 128, ${textDimming * 0.8})` }}
              >
                당신의 선택은?
              </p>
              {currentEvent.choices.map((choice, i) => {
                const emotionDot =
                  choice.emotion === "hope"
                    ? "🟢"
                    : choice.emotion === "risk"
                    ? "🔴"
                    : "";
                const hoverBorder =
                  choice.emotion === "hope"
                    ? "hover:border-green-700/50"
                    : choice.emotion === "risk"
                    ? "hover:border-red-700/50"
                    : "hover:border-gray-600";

                return (
                  <button
                    key={i}
                    onClick={() => handleChoice(choice)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 group active:scale-[0.98] ${hoverBorder}`}
                    style={{
                      backgroundColor: `rgba(17, 24, 39, ${0.5 + normalizedIsolation * 0.3})`,
                      borderColor: `rgba(55, 65, 81, ${0.5 - normalizedIsolation * 0.2})`,
                    }}
                  >
                    <span className="flex items-center gap-3">
                      {emotionDot && (
                        <span className="text-sm flex-shrink-0" aria-hidden="true">
                          {emotionDot}
                        </span>
                      )}
                      <span
                        className="font-medium text-base sm:text-lg transition-colors"
                        style={{ color: `rgba(229, 231, 235, ${textDimming})` }}
                      >
                        {choice.text}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── ENDING ─── */}
      {phase === "ending" && (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10">
          <div className="w-full max-w-lg">
            {/* ── Bad ending: special slow reveal ── */}
            {endingKey === "ending-bad" && !badEndingDone && (
              <BadEndingSequence onComplete={() => setBadEndingDone(true)} />
            )}

            {/* ── Bad ending after reveal / Good & Close endings ── */}
            {((endingKey === "ending-bad" && badEndingDone) ||
              (endingKey !== "ending-bad" && showEndingContent)) && (
              <div className="animate-slide-up">
                {/* Result title (for good/close endings) */}
                {endingKey !== "ending-bad" && (
                  <div className="text-center mb-8">
                    <div className="text-sm text-gray-500 mb-6">체험 결과</div>
                    <h2
                      className={`text-3xl sm:text-4xl font-extrabold mb-3 ${ending.color}`}
                    >
                      {ending.title}
                    </h2>
                    <p className="text-gray-400 text-lg">{ending.subtitle}</p>
                  </div>
                )}

                {/* Message box (for good/close endings) */}
                {endingKey !== "ending-bad" && ending.message && (
                  <div
                    className={`rounded-2xl p-6 border ${ending.borderColor} mb-8`}
                    style={{
                      backgroundColor: `rgba(17, 24, 39, 0.8)`,
                    }}
                  >
                    <p
                      className="text-gray-300 leading-relaxed whitespace-pre-line text-lg"
                      style={{ opacity: textDimming }}
                    >
                      {ending.message}
                    </p>
                  </div>
                )}

                {/* ── Comparison: With vs Without 안부 ── */}
                <div className="mb-6">
                  <ComparisonBlock savedDay={ending.savedDay} />
                </div>

                {/* ── 안부 Timeline ── */}
                <div
                  className="rounded-2xl p-6 border border-gray-800 mb-8"
                  style={{ backgroundColor: "rgba(17, 24, 39, 0.7)" }}
                >
                  <AnbuTimeline savedDay={ending.savedDay} />
                </div>

                {/* ── The Point ── */}
                <div
                  className="rounded-2xl p-6 border border-gray-800 mb-8"
                  style={{ backgroundColor: "rgba(17, 24, 39, 0.6)" }}
                >
                  <h3 className="font-bold text-white mb-3 text-lg">
                    이것은 시뮬레이션이지만,
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    매년{" "}
                    <strong className="text-red-400">3,378명</strong>에게 실제로
                    일어나는 일입니다.
                    <br />
                    <br />
                    만약 매일 &ldquo;괜찮아요&rdquo; 버튼 하나를 누르는 습관이
                    있었다면,
                    <br />
                    만약 12시간 미체크인 시 자동으로 보호자에게 알림이 갔다면,
                    <br />
                    <br />
                    <strong className="text-white">
                      이 7일은 완전히 달라졌을 것입니다.
                    </strong>
                  </p>
                </div>

                {/* ── CTA ── */}
                <div className="space-y-3 text-center">
                  <Link
                    href="/register"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold rounded-2xl gradient-card text-white shadow-lg hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <Heart className="w-5 h-5" fill="currentColor" />
                    안부로 예방하기
                  </Link>

                  <div className="flex items-center justify-center gap-4 pt-2">
                    <button
                      onClick={restart}
                      className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      다시 체험하기
                    </button>
                    <Link
                      href="/quiz"
                      className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      자가진단 퀴즈 →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

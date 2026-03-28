// ─── Comparison Categories ─────────────────────────────

export type ComparisonCategory =
  | "appearance"
  | "education"
  | "income"
  | "housing"
  | "marriage"
  | "social";

export interface CategoryInfo {
  id: ComparisonCategory;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: "appearance", label: "외모", icon: "👤", color: "#F43F5E", bgColor: "#FFF1F2", description: "성형, 피부과, 화장품, 브랜드 의류" },
  { id: "education", label: "학벌·교육", icon: "🎓", color: "#6366F1", bgColor: "#EEF2FF", description: "학원, 과외, 자격증, 학벌" },
  { id: "income", label: "소득·소비", icon: "💳", color: "#F59E0B", bgColor: "#FFFBEB", description: "명품, 전자기기, 차, 브랜드" },
  { id: "housing", label: "주거", icon: "🏠", color: "#10B981", bgColor: "#ECFDF5", description: "아파트, 인테리어, 동네" },
  { id: "marriage", label: "결혼·육아", icon: "💍", color: "#EC4899", bgColor: "#FDF2F8", description: "결혼 비용, 육아, 아이 교육" },
  { id: "social", label: "SNS·사회", icon: "📱", color: "#8B5CF6", bgColor: "#F5F3FF", description: "SNS 비교, 사회적 지위, 직장" },
];

export function getCategoryInfo(id: ComparisonCategory): CategoryInfo {
  return CATEGORIES.find((c) => c.id === id)!;
}

// ─── Calculator ────────────────────────────────────────

export interface CalculatorQuestion {
  id: string;
  category: ComparisonCategory;
  question: string;
  subtext: string;
  type: "money" | "time" | "scale";
  unit: string;
  min: number;
  max: number;
  step: number;
}

export interface CalculatorResult {
  monthlyCost: number;
  yearlyCost: number;
  tenYearCost: number;
  weeklyHours: number;
  yearlyHours: number;
  stressScore: number;
  categoryBreakdown: { category: ComparisonCategory; label: string; cost: number; stress: number; color: string }[];
  riskLevel: "low" | "medium" | "high" | "critical";
  riskLabel: string;
  alternatives: { icon: string; label: string; count: string }[];
}

export const CALCULATOR_QUESTIONS: CalculatorQuestion[] = [
  {
    id: "appearance-money",
    category: "appearance",
    question: "남에게 보이기 위한 외모 관리에 매월 얼마를 쓰나요?",
    subtext: "성형, 피부과, 화장품, 브랜드 의류 등 '남 따라' 쓰는 비용",
    type: "money", unit: "만원", min: 0, max: 200, step: 5,
  },
  {
    id: "appearance-stress",
    category: "appearance",
    question: "외모 비교로 인한 스트레스는 어느 정도인가요?",
    subtext: "SNS 속 다른 사람과 비교할 때 느끼는 감정",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
  {
    id: "education-money",
    category: "education",
    question: "남들 따라 교육에 추가로 지출하는 월 금액은?",
    subtext: "학원, 과외, 온라인 강의 등 '옆집 아이도 다니니까' 쓰는 비용",
    type: "money", unit: "만원", min: 0, max: 300, step: 10,
  },
  {
    id: "education-stress",
    category: "education",
    question: "학벌·교육 비교 스트레스는 어느 정도인가요?",
    subtext: "학력, 자격증, 자녀 성적 등을 비교할 때",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
  {
    id: "income-money",
    category: "income",
    question: "과시 소비에 매월 얼마를 쓰나요?",
    subtext: "명품, 최신 전자기기, 차 등 '남들 눈치' 때문에 쓰는 비용",
    type: "money", unit: "만원", min: 0, max: 300, step: 10,
  },
  {
    id: "income-stress",
    category: "income",
    question: "소득·소비 비교 스트레스는 어느 정도인가요?",
    subtext: "연봉, 차, 소비 수준을 비교할 때",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
  {
    id: "housing-money",
    category: "housing",
    question: "더 좋은 집을 위해 매월 추가 부담하는 금액은?",
    subtext: "남들 기준에 맞추려고 무리하는 월세, 대출 이자 등",
    type: "money", unit: "만원", min: 0, max: 200, step: 10,
  },
  {
    id: "housing-stress",
    category: "housing",
    question: "주거 비교 스트레스는 어느 정도인가요?",
    subtext: "아파트 평수, 동네, 인테리어를 비교할 때",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
  {
    id: "social-time",
    category: "social",
    question: "하루 평균 SNS에서 남과 비교하며 보내는 시간은?",
    subtext: "인스타그램, 유튜브, 틱톡 등에서 비교하는 시간",
    type: "time", unit: "시간", min: 0, max: 8, step: 0.5,
  },
  {
    id: "social-stress",
    category: "social",
    question: "SNS 비교 후 부정적 감정의 빈도는?",
    subtext: "타인의 게시물을 보고 위축되거나 우울해지는 정도",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
  {
    id: "marriage-money",
    category: "marriage",
    question: "결혼·육아 관련 남들 따라 쓰는 월 비용은?",
    subtext: "웨딩, 아이 학원, 브랜드 유아용품 등의 비용",
    type: "money", unit: "만원", min: 0, max: 300, step: 10,
  },
  {
    id: "marriage-stress",
    category: "marriage",
    question: "결혼·육아 압박 스트레스는 어느 정도인가요?",
    subtext: "'넌 결혼은 언제?', '아이는 언제?' 등의 압박",
    type: "scale", unit: "점", min: 0, max: 10, step: 1,
  },
];

// ─── Confessions ───────────────────────────────────────

export interface Confession {
  id: string;
  category: ComparisonCategory;
  content: string;
  reframing?: string;
  empathyCount: number;
  cheerCount: number;
  createdAt: string;
}

// ─── Challenge ─────────────────────────────────────────

export interface DailyMission {
  day: number;
  title: string;
  description: string;
  category: "awareness" | "gratitude" | "action" | "connection" | "reflection";
  categoryLabel: string;
}

export interface ChallengeProgress {
  startDate: string;
  completedDays: number[];
  reflections: Record<number, string>;
}

// ─── Stats ─────────────────────────────────────────────

export interface CommunityImpact {
  totalCalculations: number;
  totalConfessions: number;
  totalChallengeParticipants: number;
  totalIdentifiedCost: number;
  avgStressReduction: number;
}

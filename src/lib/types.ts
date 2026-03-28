export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  address: string;
  district: string;
  livingAlone: boolean;
  joinedAt: string;
  avatar?: string;
  interests: string[];
  bio?: string;
}

export interface CheckIn {
  id: string;
  userId: string;
  date: string;
  mood: MoodLevel;
  note?: string;
  createdAt: string;
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export const MOOD_LABELS: Record<MoodLevel, string> = {
  1: "많이 힘들어요",
  2: "조금 힘들어요",
  3: "보통이에요",
  4: "좋아요",
  5: "아주 좋아요",
};

export const MOOD_EMOJIS: Record<MoodLevel, string> = {
  1: "😢",
  2: "😔",
  3: "😐",
  4: "😊",
  5: "😄",
};

export const MOOD_COLORS: Record<MoodLevel, string> = {
  1: "#EF4444",
  2: "#F97316",
  3: "#EAB308",
  4: "#22C55E",
  5: "#10B981",
};

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

export interface Neighbor {
  id: string;
  name: string;
  age: number;
  district: string;
  interests: string[];
  bio: string;
  avatar: string;
  lastCheckIn: string;
  streak: number;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  district: string;
  category: string;
  maxParticipants: number;
  currentParticipants: number;
  organizer: string;
  image?: string;
}

export interface DistrictStats {
  district: string;
  totalUsers: number;
  checkedInToday: number;
  missedToday: number;
  alertsSent: number;
  avgMood: number;
}

// ─── Gamification ─────────────────────────────────────

export type CareLevel = "seed" | "sprout" | "tree" | "flower" | "forest";

export interface CareLevelInfo {
  name: string;
  minPoints: number;
  icon: string;
  color: string;
  description: string;
}

export const CARE_LEVELS: Record<CareLevel, CareLevelInfo> = {
  seed: { name: "씨앗", minPoints: 0, icon: "🌱", color: "#A3E635", description: "돌봄의 첫 걸음" },
  sprout: { name: "새싹", minPoints: 100, icon: "🌿", color: "#34D399", description: "꾸준한 안부 나눔" },
  tree: { name: "나무", minPoints: 500, icon: "🌳", color: "#10B981", description: "든든한 안전망" },
  flower: { name: "꽃", minPoints: 1500, icon: "🌸", color: "#EC4899", description: "따뜻한 이웃 지킴이" },
  forest: { name: "숲", minPoints: 5000, icon: "🏡", color: "#F97316", description: "우리 동네 수호자" },
};

export const CARE_LEVEL_ORDER: CareLevel[] = ["seed", "sprout", "tree", "flower", "forest"];

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const BADGES: Badge[] = [
  { id: "first-checkin", name: "첫 안부", description: "첫 번째 체크인을 완료했습니다", icon: "👋" },
  { id: "streak-7", name: "7일 연속", description: "7일 연속 체크인을 달성했습니다", icon: "🔥" },
  { id: "streak-30", name: "한 달의 온기", description: "30일 연속 체크인을 달성했습니다", icon: "⭐" },
  { id: "emergency-setup", name: "안전망 구축", description: "비상 연락처를 등록했습니다", icon: "🛡️" },
  { id: "neighbor-connect", name: "이웃 연결", description: "이웃에게 첫 안부를 보냈습니다", icon: "🤝" },
  { id: "community-join", name: "함께하는 힘", description: "동네 모임에 참여했습니다", icon: "🎯" },
  { id: "mood-tracker", name: "감정 기록가", description: "10일 이상 기분을 기록했습니다", icon: "📝" },
  { id: "care-sprout", name: "돌봄 새싹", description: "돌봄 레벨 새싹에 도달했습니다", icon: "🌿" },
];

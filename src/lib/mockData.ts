import { Neighbor, CommunityEvent, DistrictStats, CheckIn, MoodLevel } from "./types";

export const MOCK_NEIGHBORS: Neighbor[] = [
  {
    id: "n1",
    name: "김영희",
    age: 72,
    district: "마포구",
    interests: ["산책", "독서", "요리"],
    bio: "매일 아침 한강 산책을 즐기는 할머니입니다. 함께 산책할 분 환영해요!",
    avatar: "",
    lastCheckIn: new Date().toISOString().split("T")[0],
    streak: 14,
  },
  {
    id: "n2",
    name: "이준호",
    age: 28,
    district: "마포구",
    interests: ["운동", "게임", "영화"],
    bio: "재택근무하는 개발자입니다. 동네 친구 만들고 싶어요.",
    avatar: "",
    lastCheckIn: new Date().toISOString().split("T")[0],
    streak: 7,
  },
  {
    id: "n3",
    name: "박순자",
    age: 68,
    district: "마포구",
    interests: ["요리", "뜨개질", "텃밭"],
    bio: "요리를 좋아해요. 이웃들에게 반찬 나눠드리는 걸 즐깁니다.",
    avatar: "",
    lastCheckIn: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    streak: 3,
  },
  {
    id: "n4",
    name: "정민수",
    age: 35,
    district: "서대문구",
    interests: ["등산", "사진", "커피"],
    bio: "주말마다 북한산 다니는 직장인입니다. 등산 메이트 구합니다!",
    avatar: "",
    lastCheckIn: new Date().toISOString().split("T")[0],
    streak: 21,
  },
  {
    id: "n5",
    name: "최은정",
    age: 45,
    district: "마포구",
    interests: ["독서", "요가", "음악"],
    bio: "1인 가구 5년차, 혼자만의 시간도 좋지만 가끔 수다 떨 사람이 그립습니다.",
    avatar: "",
    lastCheckIn: new Date().toISOString().split("T")[0],
    streak: 30,
  },
  {
    id: "n6",
    name: "한우진",
    age: 82,
    district: "마포구",
    interests: ["바둑", "산책", "TV"],
    bio: "아내를 먼저 보내고 혼자 살고 있어요. 바둑 둘 사람 있으면 좋겠어요.",
    avatar: "",
    lastCheckIn: new Date(Date.now() - 172800000).toISOString().split("T")[0],
    streak: 0,
  },
];

export const MOCK_EVENTS: CommunityEvent[] = [
  {
    id: "e1",
    title: "마포구 아침 산책 모임",
    description: "매주 토요일 아침 8시, 한강공원에서 함께 산책해요. 참여비 무료, 누구나 환영합니다!",
    date: "2026-04-05",
    time: "08:00",
    location: "마포한강공원 입구",
    district: "마포구",
    category: "건강",
    maxParticipants: 20,
    currentParticipants: 12,
    organizer: "마포구 주민센터",
  },
  {
    id: "e2",
    title: "혼밥 탈출! 동네 한끼",
    description: "혼자 먹기 심심한 분들 모여서 함께 밥 먹어요. 이번 주 메뉴: 된장찌개",
    date: "2026-04-02",
    time: "12:00",
    location: "마포구민회관 1층",
    district: "마포구",
    category: "식사",
    maxParticipants: 15,
    currentParticipants: 8,
    organizer: "동네 한끼 봉사단",
  },
  {
    id: "e3",
    title: "시니어 스마트폰 교실",
    description: "스마트폰 기본 사용법부터 카카오톡, 배달앱까지. 청년 봉사자가 1:1로 알려드립니다.",
    date: "2026-04-03",
    time: "14:00",
    location: "마포구립도서관 3층",
    district: "마포구",
    category: "교육",
    maxParticipants: 10,
    currentParticipants: 10,
    organizer: "디지털 배움터",
  },
  {
    id: "e4",
    title: "북클럽 - 이달의 책",
    description: "이번 달은 '언어의 온도'를 읽고 이야기 나눠요. 책을 안 읽어도 참여 가능!",
    date: "2026-04-08",
    time: "19:00",
    location: "망원동 독립서점 '페이지'",
    district: "마포구",
    category: "문화",
    maxParticipants: 12,
    currentParticipants: 5,
    organizer: "동네 북클럽",
  },
  {
    id: "e5",
    title: "텃밭 가꾸기 체험",
    description: "옥상 텃밭에서 상추, 고추 등을 함께 키워요. 수확물은 나눠 가져갑니다.",
    date: "2026-04-12",
    time: "10:00",
    location: "성산동 주민센터 옥상",
    district: "마포구",
    category: "취미",
    maxParticipants: 8,
    currentParticipants: 6,
    organizer: "도시농부 마포",
  },
];

export const MOCK_DISTRICT_STATS: DistrictStats[] = [
  { district: "마포구", totalUsers: 1247, checkedInToday: 1089, missedToday: 158, alertsSent: 23, avgMood: 3.8 },
  { district: "서대문구", totalUsers: 892, checkedInToday: 756, missedToday: 136, alertsSent: 18, avgMood: 3.6 },
  { district: "은평구", totalUsers: 1034, checkedInToday: 891, missedToday: 143, alertsSent: 21, avgMood: 3.7 },
  { district: "강남구", totalUsers: 1589, checkedInToday: 1423, missedToday: 166, alertsSent: 12, avgMood: 4.0 },
  { district: "송파구", totalUsers: 1321, checkedInToday: 1178, missedToday: 143, alertsSent: 15, avgMood: 3.9 },
  { district: "영등포구", totalUsers: 987, checkedInToday: 834, missedToday: 153, alertsSent: 25, avgMood: 3.5 },
  { district: "성동구", totalUsers: 756, checkedInToday: 678, missedToday: 78, alertsSent: 8, avgMood: 4.1 },
  { district: "광진구", totalUsers: 645, checkedInToday: 567, missedToday: 78, alertsSent: 10, avgMood: 3.7 },
];

export function generateCheckInHistory(days: number = 30): CheckIn[] {
  const history: CheckIn[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    if (Math.random() < 0.1 && i > 0) continue;

    const mood = (Math.floor(Math.random() * 3) + 3) as MoodLevel;

    history.push({
      id: `c-${i}`,
      userId: "current",
      date: dateStr,
      mood,
      createdAt: date.toISOString(),
    });
  }

  return history;
}

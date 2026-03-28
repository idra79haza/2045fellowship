import { Confession, DailyMission, ComparisonCategory, CommunityImpact } from "./types";

// ─── Mock Confessions ──────────────────────────────────

export const MOCK_CONFESSIONS: Confession[] = [
  {
    id: "conf-1",
    category: "appearance",
    content: "인스타에서 예쁜 사람들만 보다가 자존감이 바닥나서 결국 성형 상담을 받았어요. 200만원 썼는데 만족스럽지도 않고, 또 다른 곳을 고치고 싶어져요. 끝이 없는 것 같아요.",
    reframing: "외모에 투자하고 싶은 마음은 자연스럽습니다. 하지만 연구에 따르면 성형 후 만족도는 평균 6개월 후 수술 전 수준으로 돌아갑니다. 진정한 자신감은 외모가 아니라, 자신만의 고유한 가치를 인정하는 데서 옵니다. 200만원으로 당신이 정말 하고 싶었던 일을 해보는 건 어떨까요?",
    empathyCount: 234,
    cheerCount: 189,
    createdAt: "2026-03-27T14:30:00",
  },
  {
    id: "conf-2",
    category: "education",
    content: "옆집 아이는 영어·수학·피아노·코딩 학원을 다녀요. 우리 아이만 뒤처질까 봐 무리해서 4개 학원에 등록했는데, 카드값이 감당이 안 돼요. 남편이랑 매일 돈 때문에 싸워요.",
    reframing: "자녀의 미래를 걱정하는 마음은 좋은 부모의 증거입니다. 하지만 하버드 대학 연구에 따르면, 아이의 장기적 성공을 결정하는 것은 학원 수가 아니라 '가정의 정서적 안정'입니다. 부모의 경제적 스트레스는 아이에게 더 큰 불안을 줍니다. 정말 중요한 1~2개에 집중하는 것이 가족 모두에게 더 좋을 수 있습니다.",
    empathyCount: 412,
    cheerCount: 356,
    createdAt: "2026-03-27T10:15:00",
  },
  {
    id: "conf-3",
    category: "income",
    content: "회사 동기가 벤츠를 뽑았어요. 나도 모르게 카드론으로 BMW 계약했습니다. 월 90만원 할부금에 보험·유지비까지 하면 월급의 절반이 차에 들어가요. 차 안에서 라면 먹는 내가 한심해요.",
    reframing: "사회적 비교는 인간의 본능이지만, 그 본능이 당신의 재정을 위협하고 있다면 멈춰야 할 때입니다. 차는 이동 수단이지, 당신의 가치를 증명하는 도구가 아닙니다. 월 90만원이면 연 1,080만원, 3년이면 3,240만원입니다. 이 금액은 세계여행, 자기계발, 비상금 모두를 가능하게 합니다.",
    empathyCount: 367,
    cheerCount: 298,
    createdAt: "2026-03-26T22:45:00",
  },
  {
    id: "conf-4",
    category: "housing",
    content: "친구들은 다 강남·판교에 아파트가 있는데, 저는 아직 월세방이에요. 무리해서 영끌 매수를 했는데 금리가 올라서 이자만 월 150만원이에요. 숨이 막혀요.",
    reframing: "집은 삶의 공간이지, 사회적 지위의 척도가 아닙니다. 대한민국 가계부채가 GDP 대비 105%를 넘은 건, 당신만의 문제가 아니라 사회 구조의 문제입니다. 무리한 대출로 매일 불안에 시달리는 것보다, 감당 가능한 범위에서 마음 편히 사는 것이 진정한 부자의 삶입니다.",
    empathyCount: 521,
    cheerCount: 445,
    createdAt: "2026-03-26T18:20:00",
  },
  {
    id: "conf-5",
    category: "social",
    content: "인스타그램에서 다들 예쁜 카페, 해외여행, 명품 언박싱을 올려요. 저는 집에서 편의점 도시락 먹으면서 그걸 보고 있으면 제 인생이 너무 초라하게 느껴져요. 폰을 내려놓고 싶은데 중독된 것 같아요.",
    reframing: "SNS는 '하이라이트 모음집'입니다. 그 뒤에는 보이지 않는 고민, 빚, 외로움이 있습니다. 연구에 따르면 SNS 사용을 하루 30분으로 줄이면 우울감과 외로움이 유의미하게 감소합니다. 오늘 SNS 시간의 절반만 당신이 진짜 좋아하는 활동에 써보세요.",
    empathyCount: 634,
    cheerCount: 501,
    createdAt: "2026-03-26T09:30:00",
  },
  {
    id: "conf-6",
    category: "marriage",
    content: "서른다섯인데 아직 미혼이에요. 명절마다 '넌 언제 결혼하니?' 질문에 숨이 막혀요. 솔직히 결혼이 싫은 게 아니라, 남들처럼 큰 웨딩·신혼여행·집 마련을 못 해서 시작조차 못 하겠어요.",
    reframing: "결혼의 가치는 웨딩홀 크기나 신혼집 평수로 결정되지 않습니다. '남들만큼'이라는 기준이 당신의 행복한 시작을 가로막고 있다면, 그 기준 자체를 다시 생각해볼 때입니다. 한국의 출산율이 세계 최저인 이유 중 하나가 바로 이 '비교 기준'입니다. 당신만의 속도, 당신만의 방식이 있습니다.",
    empathyCount: 478,
    cheerCount: 412,
    createdAt: "2026-03-25T20:10:00",
  },
  {
    id: "conf-7",
    category: "appearance",
    content: "다이어트를 5년째 하고 있어요. 46kg인데도 '더 빼야 해'라고 생각해요. 회사 동료가 XS 사이즈 입는 걸 보면 점심을 못 먹겠어요. 건강검진에서 영양실조 판정 받았는데도 멈출 수가 없어요.",
    reframing: "건강검진에서 영양실조 판정을 받았다면, 이것은 더 이상 '다이어트'가 아니라 몸이 보내는 위험 신호입니다. 미의 기준은 시대마다 문화마다 다르지만, 건강은 보편적입니다. 46kg의 당신은 충분히 아름답습니다. 지금 필요한 것은 전문 상담사와의 대화입니다.",
    empathyCount: 389,
    cheerCount: 567,
    createdAt: "2026-03-25T15:45:00",
  },
  {
    id: "conf-8",
    category: "education",
    content: "서울대 나온 고등학교 동창이 연봉 2억이래요. 저는 지방대 나와서 연봉 3천인데, 동창 모임에 갈 때마다 자격지심이 들어요. 학력 세탁하려고 대학원 등록했는데 등록금 대출이 또 늘어났어요.",
    reframing: "학벌이 성공을 보장하지 않는다는 수많은 연구와 사례가 있습니다. 대학원이 진정한 배움을 위한 것이라면 응원하지만, '학력 세탁'이 목적이라면 그 돈과 시간을 실력 쌓기에 투자하는 것이 현실적입니다. 이력서의 학교 이름보다 당신이 만든 결과물이 더 오래 말해줍니다.",
    empathyCount: 445,
    cheerCount: 334,
    createdAt: "2026-03-25T12:00:00",
  },
  {
    id: "conf-9",
    category: "income",
    content: "엄마가 '옆집 아들은 집 사줬대' 하시면 가슴이 무너져요. 월급 모아서 용돈 드리는데, 그것만으론 부족한 것 같아요. 부모님께 효도 못 하는 불효자 같아서 매일 죄책감에 시달려요.",
    reframing: "부모님께 마음을 전하는 방법은 집을 사드리는 것만이 아닙니다. 정기적으로 연락하고, 함께 시간을 보내고, 건강을 챙겨드리는 것이 더 큰 효도입니다. '옆집 아들'의 상황은 모릅니다. 빚일 수도, 다른 희생이 있을 수도 있습니다. 당신은 이미 충분히 좋은 자녀입니다.",
    empathyCount: 556,
    cheerCount: 489,
    createdAt: "2026-03-24T19:30:00",
  },
  {
    id: "conf-10",
    category: "social",
    content: "유튜버들 보면 20대에 벌써 수억을 벌어요. 같은 나이인데 왜 나는 이 모양일까 하는 생각이 들어서 새벽까지 쇼츠만 보다가 출근하는 게 일상이 됐어요.",
    reframing: "유튜브에 보이는 '성공한 20대'는 전체 유튜버의 1%도 안 됩니다. 나머지 99%의 이야기는 보이지 않죠. 성공의 타이밍은 사람마다 다릅니다. 새벽까지 쇼츠를 보는 시간을 하루 30분만 당신의 성장에 투자해보세요. 1년이면 180시간, 이것만으로도 새로운 기술을 배울 수 있습니다.",
    empathyCount: 401,
    cheerCount: 378,
    createdAt: "2026-03-24T23:50:00",
  },
];

// ─── Reframing Templates ───────────────────────────────

export const REFRAMING_TEMPLATES: Record<ComparisonCategory, string[]> = {
  appearance: [
    "외모에 대한 고민은 누구나 합니다. 하지만 대한민국이 성형수술 1인당 세계 1위이면서 행복지수 OECD 최하위인 이유를 생각해보세요. 외모 투자가 행복을 보장하지 않습니다. 오늘 거울을 보면서, 남과 비교하지 말고 '나만의 매력'을 하나만 찾아보세요. 그것이 진짜 자신감의 시작입니다.",
    "당신이 부러워하는 그 사람도 누군가를 부러워하고 있습니다. 비교의 사슬에는 끝이 없어요. 외모 투자 대신 '경험'에 투자해보는 건 어떨까요? 여행, 취미, 배움 — 이것들이 진짜 당신을 빛나게 합니다. 10년 후 기억에 남는 것은 얼굴이 아니라 경험입니다.",
  ],
  education: [
    "교육에 대한 투자는 좋지만, 그 동기가 '남보다 앞서기 위해'라면 다시 생각해볼 필요가 있습니다. 진정한 배움은 경쟁이 아니라 호기심에서 시작합니다. 학원 수보다 중요한 것은 '배우는 즐거움'입니다. 그 즐거움을 빼앗기지 마세요.",
    "한국의 연간 사교육비 26조원. 하지만 행복지수는 OECD 최하위입니다. 교육의 목적이 '남보다 나은 스펙'이 되는 순간, 배움의 본질을 잃게 됩니다. 당신이나 자녀에게 정말 필요한 것은 '자기만의 관심사를 깊이 파는 경험'입니다.",
  ],
  income: [
    "소비는 자기 표현의 한 방법이지만, '남에게 보이기 위한 소비'는 끝없는 블랙홀입니다. 진정한 풍요는 더 많이 소유하는 것이 아니라, 가진 것에 만족하는 능력입니다. 이번 달 '비교 소비'를 한 가지만 줄여보세요. 그 돈으로 정말 원하는 경험을 해보세요.",
    "가계부채 GDP 대비 105%. 이 숫자의 상당 부분이 '비교 소비'에서 옵니다. 누군가의 소비를 따라가느라 내 미래를 저당 잡히고 있지는 않은지 돌아보세요. 1년만 비교 소비를 줄이면, 놀라운 금액이 모입니다.",
  ],
  housing: [
    "집은 삶의 공간이지 사회적 지위의 척도가 아닙니다. 강남 아파트에 살면서 대출 이자에 시달리는 것과, 작은 집에서 마음 편히 사는 것 중 어느 쪽이 진짜 부자일까요? 감당 가능한 범위에서 행복한 공간을 만드는 것이 진짜 현명한 선택입니다.",
    "'내 집 마련'의 압박이 한국인의 삶을 얼마나 옥죄고 있는지 생각해보세요. 집 한 채를 위해 20~30년의 시간과 자유를 저당 잡히는 것이 과연 합리적인 선택인지, 나만의 기준으로 다시 판단해보세요.",
  ],
  marriage: [
    "결혼과 출산은 타이밍이 아니라 준비가 중요합니다. 남들의 시간표가 아닌, 나만의 시간표로 살아도 됩니다. 한국의 출산율이 세계 최저인 이유 중 하나가 바로 '비교 기준'에 맞추려는 압박입니다. 당신의 인생은 당신의 것입니다.",
    "결혼이든 비혼이든, 그 선택이 '남들 때문'이 아니라 '나의 행복'을 위한 것이라면 모두 옳은 선택입니다. 명절의 질문은 관심의 표현이지만, 그 관심이 압박이 된다면 경계를 만들어도 됩니다.",
  ],
  social: [
    "SNS는 '하이라이트 모음집'입니다. 아무도 실패, 외로움, 빚을 게시하지 않습니다. 연구에 따르면 SNS 사용을 하루 30분으로 줄이면 우울감과 외로움이 유의미하게 감소합니다. 오늘부터 SNS 시간의 절반만 당신이 진짜 좋아하는 활동에 투자해보세요.",
    "수백만 팔로워의 인플루언서도 화면 밖에서는 불안과 싸우고 있습니다. 보이는 것이 전부가 아닙니다. 일주일만 SNS를 멈추고 현실의 관계에 집중해보세요. 놀라울 만큼 마음이 가벼워질 것입니다.",
  ],
};

// ─── 21-Day Challenge Missions ─────────────────────────

export const CHALLENGE_MISSIONS: DailyMission[] = [
  // Week 1: 인식 (Awareness)
  { day: 1, title: "비교 순간 포착하기", description: "오늘 하루, 비교하는 순간을 3번 이상 인식하고 기록하세요. 언제, 누구와, 무엇을 비교했나요?", category: "awareness", categoryLabel: "인식" },
  { day: 2, title: "SNS 사용 시간 측정", description: "오늘 SNS 총 사용 시간을 확인하세요. 그 중 '비교 스크롤링'은 몇 분이었나요?", category: "awareness", categoryLabel: "인식" },
  { day: 3, title: "비교 비용 되돌아보기", description: "지난 한 달, '남 따라' 쓴 돈을 3가지만 적어보세요. 총 얼마인가요?", category: "awareness", categoryLabel: "인식" },
  { day: 4, title: "감정 일기 쓰기", description: "비교 후 느낀 감정을 솔직하게 적어보세요. 어떤 감정이 가장 많았나요?", category: "reflection", categoryLabel: "성찰" },
  { day: 5, title: "비교 트리거 찾기", description: "나를 비교하게 만드는 상황/사람/매체를 3가지 찾아보세요.", category: "awareness", categoryLabel: "인식" },
  { day: 6, title: "미디어 다이어트", description: "오늘 하루 SNS 사용을 30분으로 제한해보세요. 남은 시간에 무엇을 했나요?", category: "action", categoryLabel: "행동" },
  { day: 7, title: "1주차 회고", description: "이번 주 비교 습관에 대해 새롭게 알게 된 것은 무엇인가요? 자유롭게 적어보세요.", category: "reflection", categoryLabel: "성찰" },

  // Week 2: 전환 (Action)
  { day: 8, title: "감사 목록 만들기", description: "비교 없이, 지금 내 삶에서 감사한 것 5가지를 적어보세요.", category: "gratitude", categoryLabel: "감사" },
  { day: 9, title: "나만의 기준 세우기", description: "남의 기준이 아닌, '나만의 성공 기준' 3가지를 정의해보세요.", category: "reflection", categoryLabel: "성찰" },
  { day: 10, title: "비교 대신 응원 보내기", description: "부러웠던 사람에게 진심 어린 축하/응원 메시지를 보내보세요.", category: "connection", categoryLabel: "연결" },
  { day: 11, title: "과시 소비 하루 멈추기", description: "오늘은 '남에게 보이기 위한' 소비를 하나도 하지 않겠다고 선언하세요.", category: "action", categoryLabel: "행동" },
  { day: 12, title: "진짜 나 공유하기", description: "SNS에 꾸미지 않은 일상 사진을 올려보세요. 또는 가까운 사람에게 솔직한 이야기를 하세요.", category: "connection", categoryLabel: "연결" },
  { day: 13, title: "비교 에너지 전환", description: "비교하고 싶을 때, 대신 10분간 운동/독서/명상을 해보세요.", category: "action", categoryLabel: "행동" },
  { day: 14, title: "2주차 회고", description: "비교 습관에 어떤 변화가 생겼나요? 가장 효과적이었던 전략은?", category: "reflection", categoryLabel: "성찰" },

  // Week 3: 성장 (Growth)
  { day: 15, title: "과거의 나와 비교하기", description: "1년 전의 나와 지금의 나를 비교해보세요. 어떤 성장이 있었나요?", category: "gratitude", categoryLabel: "감사" },
  { day: 16, title: "비교 프리 존 만들기", description: "비교를 유발하는 앱/계정/그룹을 하나 이상 정리(언팔/뮤트)하세요.", category: "action", categoryLabel: "행동" },
  { day: 17, title: "나를 위한 투자", description: "비교에 쓸 돈/시간을 나 자신을 위한 것에 투자하세요. 무엇을 선택했나요?", category: "action", categoryLabel: "행동" },
  { day: 18, title: "비교 없는 대화", description: "가까운 사람과 30분 이상 대화하되, 비교 표현을 쓰지 않기. 어려웠나요?", category: "connection", categoryLabel: "연결" },
  { day: 19, title: "미래의 나에게 편지", description: "비교에서 자유로워진 미래의 나에게 편지를 써보세요.", category: "reflection", categoryLabel: "성찰" },
  { day: 20, title: "나만의 선언문", description: "'나는 더 이상 ___를 비교하지 않겠다'는 개인 선언문을 작성하세요.", category: "reflection", categoryLabel: "성찰" },
  { day: 21, title: "21일 완주 축하", description: "21일간의 여정을 돌아보세요. 가장 큰 변화는 무엇인가요? 축하합니다!", category: "gratitude", categoryLabel: "감사" },
];

// ─── Community Stats (Mock) ────────────────────────────

export const MOCK_COMMUNITY_IMPACT: CommunityImpact = {
  totalCalculations: 14827,
  totalConfessions: 3241,
  totalChallengeParticipants: 2156,
  totalIdentifiedCost: 47200000000, // 472억원
  avgStressReduction: 34,
};

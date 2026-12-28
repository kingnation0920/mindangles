export type TopicId =
  | 'person'
  | 'trend'
  | 'relation'
  | 'achievement'
  | 'media'
  | 'recovery';

export interface TopicDef {
  id: TopicId;
  label: string;
  shortLabel: string;
  description: string;
}

export const SITE = {
  name: 'Mind Angles',
  koName: '마인드 앵글스',
  domain: 'https://mindangles.com',
  tagline: '하나의 현상과 마음을 여러 각도에서 비추는 심리 추적 에세이',
  seoTagline: '다각도 심리 추적 에세이 매거진',
  description:
    '동시대의 사회현상과 실존 인물의 선택을 공개자료와 심리학의 다각도로 풀어내고, 우리 일상의 마음으로 돌려놓는 1인칭 심리에세이 매거진.',
  authorName: '사람과성장 센터장',
  authorByline: '상담실 밖의 센터장',
  authorTitle: '보건복지부 임상심리사 1급 · 코칭심리학 박사과정',
  authorBio:
    '낮에는 사람과성장 코칭심리상담센터에서 마음을 듣고, 밤에는 세상과 인물의 이면을 심리학의 여러 각도로 기록합니다.',
  orgName: '사람과성장 코칭심리상담센터',
  orgUrl: 'https://mindgrove.kr',
  orgAboutUrl: 'https://mindgrove.kr/about',
  defaultOgImage: '/og-default.png',
  locale: 'ko_KR',
} as const;

export const TOPICS: readonly TopicDef[] = [
  {
    id: 'person',
    label: '실존 인물의 선택',
    shortLabel: '실존 인물',
    description:
      '공개된 인터뷰와 기록을 따라가며, 한 사람의 선택 뒤에 놓인 심리적 압박과 맥락을 단정 없이 읽어 봅니다.',
  },
  {
    id: 'trend',
    label: '세대·직장 트렌드',
    shortLabel: '세대·직장',
    description:
      '일터와 세대를 관통하는 유행과 피로의 이면에서, 오늘을 버티는 사람들의 마음 구조를 짚어 봅니다.',
  },
  {
    id: 'relation',
    label: '관계·가족 문화',
    shortLabel: '관계·가족',
    description:
      '가까울수록 어려워지는 가족과 연인, 타인과의 경계선을 두 개 이상의 심리적 각도로 바라봅니다.',
  },
  {
    id: 'achievement',
    label: '소비·성취 현상',
    shortLabel: '소비·성취',
    description:
      '성취 강박, 비교, 과시와 공허 사이에서 흔들리는 자기가치감의 작동 방식을 차분히 풀어냅니다.',
  },
  {
    id: 'media',
    label: '미디어·여론 반응',
    shortLabel: '미디어·여론',
    description:
      'SNS와 알고리즘, 대중의 열광과 비난이 개인의 수치심과 통제감에 어떤 파문을 일으키는지 추적합니다.',
  },
  {
    id: 'recovery',
    label: '회복·전환의 서사',
    shortLabel: '회복·전환',
    description:
      '흔들림을 고쳐야 할 결함이 아니라 삶의 속도와 박자를 다시 조율하는 신호로 바라보는 이야기입니다.',
  },
] as const;

export const TOPIC_MAP: Record<TopicId, TopicDef> = Object.fromEntries(
  TOPICS.map((topic) => [topic.id, topic]),
) as Record<TopicId, TopicDef>;

export const EDITORIAL_PRINCIPLES = [
  '원출처 팩트 확인: 요약이나 루머 대신 당사자 인터뷰 원문, 공식 발표, 기관 통계 등 공개된 1차 기록을 기준으로 삼습니다.',
  '원거리 진단·병리 낙인 금지: 실존 인물에게 정신과 진단명이나 성격장애 라벨을 붙이지 않고, 공개된 말과 행동에서 읽히는 보편적 심리 기능만 다룹니다.',
  '다각도 검증(Mind Angles): 모든 현상은 두 개 이상의 경쟁 심리 각도와 구조적 반대 시선을 함께 비추며, 검증된 학술 연구에 기대어 설명합니다.',
  '내 삶으로의 대입과 위안: 타인의 뉴스를 심판하는 대신, 그 장면을 보며 흔들리는 우리 자신의 일상으로 시선을 돌려놓습니다.',
] as const;

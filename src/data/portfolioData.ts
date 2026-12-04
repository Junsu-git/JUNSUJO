export interface FeaturedProject {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  metricBadge: string;
  tags: string[];
  slides: { src: string; alt: string; caption: string }[];
  placeholderSummary?: {
    stack: string;
    highlight: string;
  };
}

export interface DirectoryItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  category: 'dev' | 'design' | 'data' | 'coursework';
  categoryLabel: string;
  route: string;
  tags: string[];
  image?: { src: string; alt: string };
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
  linkLabel: string;
  route: string;
}

export const PORTFOLIO_EMAIL = 'wnstn2228@naver.com';
export const PORTFOLIO_GITHUB = 'https://github.com/Junsu-git';

export const HERO_PILLARS_PREVIEW = [
  { label: 'Client Stack', value: 'C · C# · Unity' },
  { label: 'Network & Server', value: '.NET TCP · Supabase 캐시·무결성' },
  { label: 'Data & SQL', value: 'SQLD · 데이터 엔지니어링 수료' },
  { label: 'AI & Leadership', value: 'AI 실전 개발 · 다수 프로젝트 팀장' }
] as const;

export const HERO_METRICS = [
  { value: '4.5 / 4.5', label: '유한대 3학년 평점' },
  { value: '8건+', label: '팀장 · 리드 프로젝트 수행' },
  { value: '14건+', label: '클라이언트·서버·분석 산출물' }
] as const;

export const PROOF_STATS = [
  { value: 'C · C# · Unity', label: '클라이언트 아키텍처·비동기 제어' },
  { value: '.NET TCP · 캐시', label: 'Supabase 원본→캐시·무결성→클라 연동' },
  { value: 'SQLD · 부트캠프', label: '데이터 자격 취득 및 4차 과제 수료' },
  { value: 'AI · 팀 리드', label: 'AI 병렬 설계·다수 프로젝트 팀장 책임감' }
] as const;

export const COMPETENCY_BARS = [
  { label: 'C · C# · Unity', pct: 94, count: '4건+' },
  { label: '네트워크 · 서버', pct: 86, count: 'TCP · DB' },
  { label: 'SQLD · 데이터', pct: 82, count: '자격·수료' },
  { label: 'AI 활용 개발', pct: 88, count: '실전 적용' },
  { label: '팀장 · 협업 리드', pct: 90, count: '8건+' }
] as const;

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'client-unity',
    index: '01',
    title: 'C · C# · Unity 클라이언트 구현',
    badge: 'Primary Focus',
    summary: 'C, C#, Unity를 기반으로 게임 규칙·UI·비동기 흐름이 꼬이지 않는 클라이언트 구조를 직접 설계하고 완주합니다.',
    bullets: [
      'C · C# 문법과 메모리/객체 흐름 이해를 바탕으로 Unity 2D·3D 프로젝트 구현',
      'Core → View → Rule → Actor 4계층 분리 및 Action·event 기반 UI 경계 차단',
      'UniTask 비동기 시퀀스로 카메라 연출·입력 잠금 제어, CSV · Addressables 동적 조립'
    ],
    linkLabel: '약국 프로젝트 아키텍처 보기',
    route: '/projects/project-01-pharmacy?section=core'
  },
  {
    id: 'network-server',
    index: '02',
    title: '네트워크 프로그래밍 & 서버–클라 연동',
    badge: '.NET TCP · Supabase',
    summary: '클라이언트가 서버와 어떻게 통신하고 데이터를 신뢰해야 하는지 이해하기 위해, 서버·프로토콜·DB 연동까지 직접 구축했습니다.',
    bullets: [
      'C# .NET TCP 소켓 서버 및 16B 길이 프리픽스 패킷 프레이밍·송신 직렬화 직접 구현',
      'AI 도구를 활용해 서버 · 공용 프로토콜(DTO) · Unity 클라이언트를 일관된 규약으로 제작',
      'Supabase(데이터 원본) → 서버(원본 기반 캐시 데이터 생성 및 무결성 검사) → 실제 클라이언트 연결 검증'
    ],
    linkLabel: '캡스톤 TCP · 서버 구조 보기',
    route: '/projects/project-04-capstone?section=core'
  },
  {
    id: 'data-sqld',
    index: '03',
    title: 'SQLD & 데이터 엔지니어링 기초',
    badge: 'SQLD · Comento',
    summary: '게임 클라이언트도 결국 데이터를 다루는 영역이기에, SQLD 자격과 데이터 엔지니어링 실무 과제로 데이터 정합성 감각을 다졌습니다.',
    bullets: [
      'SQLD(한국데이터산업진흥원) 자격 취득 및 Comento 데이터 엔지니어링 직무부트캠프 수료',
      'MySQL DDL/DML, ERD 설계, 보안 계정 분리 및 실행 계획(cost) 인덱스 성능 개선 실습 완수',
      '4계층 플레이 로그 스키마 설계 및 실측 데이터 검증(메이플 키우기 · TOP50 분석 등)'
    ],
    linkLabel: '데이터 분석·로깅 기록 보기',
    route: '/projects/sub-07-maple?section=core'
  },
  {
    id: 'ai-productivity',
    index: '04',
    title: 'AI 활용 개발 및 문제 해결',
    badge: 'AI Workflow',
    summary: 'AI를 단순 코드 자동완성이 아니라 설계 검증·프로토콜 구축·반복 파이프라인 자동화의 실전 파트너로 활용합니다.',
    bullets: [
      'AI와 협업해 서버–프로토콜–클라이언트 인터페이스 및 패킷 분할·병합 테스트 케이스 구축',
      'Supabase 원본 데이터 캐싱·무결성 검증 로직 및 로그 분석 스크립트 제작 속도 향상',
      'GameAify AI 기술상 수상(누리살이) · AI 출력물을 그대로 쓰지 않고 직접 검증·리팩토링'
    ],
    linkLabel: '누리살이 AI 기술상 프로젝트',
    route: '/projects/project-02-nuri'
  }
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'p01',
    index: 'PROJECT 01',
    slug: 'project-01-pharmacy',
    title: '내 약국에는 정상이 없다',
    subtitle: '손님의 증상에 맞춰 약을 처방하고 하루 장사를 운영하는 1인칭 3D 약국 경영 게임',
    role: '4인 팀장 · 리드 클라이언트 개발',
    metricBadge: '4계층 분리 · 89.4MB 빌드',
    tags: ['Unity', 'C#', 'UniTask', 'Addressables'],
    slides: [],
    placeholderSummary: {
      stack: 'Core → View → Rule → Actor 4-Layer + CSV 18 NPCs',
      highlight: '24시간 영업 루프, 3종 원형 메뉴, NUnit 검증'
    }
  },
  {
    id: 'p02',
    index: 'PROJECT 02',
    slug: 'project-02-nuri',
    title: '누리살이',
    subtitle: '7단계 곡물 가공·대기열 생산 규칙으로 구현한 2D 방치형 타이쿤 (GameAify AI 기술상)',
    role: 'PM · 메인 프로그래밍',
    metricBadge: 'AI 기술상 수상 · Unity 6',
    tags: ['Unity 6', 'C#', 'BuildingQueue', 'AI 기술상'],
    slides: [],
    placeholderSummary: {
      stack: 'Queue-Driven Production Pipeline + Offline Recovery',
      highlight: '7단계 곡물 가공, 건물 대기열 동기화'
    }
  },
  {
    id: 'p03',
    index: 'PROJECT 03',
    slug: 'project-03-warrior',
    title: '최후의 전사',
    subtitle: '4단 피라미드 고저차와 동시 행동 규칙을 플레이테스트로 다듬은 4인 전략 보드게임',
    role: '5인 팀장 · PM · 시스템·룰북 기획',
    metricBadge: '5회 테스트 · 성적 A+',
    tags: ['보드게임', '규칙 설계', 'Figma', '플레이테스트'],
    slides: [
      {
        src: './assets/warrior/warrior-real-board.jpg',
        alt: '실물 4층 피라미드 보드판',
        caption: '직접 제작한 7×7×4 4단계 입체 피라미드 보드판 실물'
      },
      {
        src: './assets/warrior/warrior-real-cards.jpg',
        alt: '실물 카드 풀 세트',
        caption: '황금 카드 · 기본 카드 · 4대 클래스 스킬 카드와 6색 범위 격자'
      },
      {
        src: './assets/warrior/warrior-real-pieces.jpg',
        alt: '3D 프린팅 클래스 기물 실물',
        caption: '3D 프린터로 출력한 4대 클래스 기물 실물'
      },
      {
        src: './assets/warrior/warrior-figma-prototype.jpg',
        alt: 'Figma 디지털 프로토타입',
        caption: 'Figma 디지털 보드게임 프로토타입'
      },
      {
        src: './assets/warrior/warrior-rulebook.jpg',
        alt: 'Figma 공식 룰북 원페이저',
        caption: 'Figma 공식 룰북 원페이저'
      }
    ]
  },
  {
    id: 'p04',
    index: 'PROJECT 04',
    slug: 'project-04-capstone',
    title: '비드 앤 디펜스 · RootMarket',
    subtitle: 'Unity 클라이언트와 C# .NET TCP 서버를 분리 설계한 멀티플레이 디펜스 캡스톤',
    role: '팀장 · 클라이언트·서버 개발',
    metricBadge: '캡스톤 우수작품 선정',
    tags: ['Unity', 'C#', '.NET TCP', '패킷 프레이밍'],
    slides: [
      {
        src: './assets/career/capstone-prototype.png',
        alt: 'Bid & Defence 웹 프로토타입 화면',
        caption: '웹 프로토타입 및 공용 프로토콜 설계 화면'
      },
      {
        src: './assets/career/capstone-selection.jpg',
        alt: '캡스톤 디자인 우수작품 선발 안내',
        caption: '2026학년도 2학기 캡스톤디자인 우수작품 선정'
      }
    ]
  }
];

export const DIRECTORY_ITEMS: DirectoryItem[] = [
  {
    id: 'sub-01',
    index: '01',
    title: 'P(Pawn)의 거짓',
    kicker: 'PM · 기획 · 프로그래밍',
    description: '체스 기물 소환과 폰 승격 페이즈를 구현한 3D 보스 액션 프로토타입',
    category: 'dev',
    categoryLabel: '개발 구현',
    route: '/projects/sub-01-pawn',
    tags: ['Unity', 'C#', '보스 패턴']
  },
  {
    id: 'sub-02',
    index: '02',
    title: '아기 해달 뀨아',
    kicker: '1인 개발',
    description: 'Redbrick 환경에서 수중 관성 이동과 스폰 테이블을 구현한 2D 게임',
    category: 'dev',
    categoryLabel: '개발 구현',
    route: '/projects/sub-02-otter',
    tags: ['JavaScript', 'Redbrick', '물리 이동']
  },
  {
    id: 'sub-03',
    index: '03',
    title: '담다(DamDa) 앱 기획',
    kicker: '1인 기획',
    description: '스마트폰 PIP 송출 연결 모드와 17개 화면 와이어프레임 UX 설계',
    category: 'design',
    categoryLabel: '기획 · UX',
    route: '/projects/sub-03-damda',
    tags: ['서비스 기획', 'UX/UI', '17화면']
  },
  {
    id: 'sub-04',
    index: '04',
    title: '림버스 컴퍼니 도감 UX/UI',
    kicker: '1인 UX/UI 설계',
    description: 'Figma 변수 토큰 기반 다크·라이트 테마 도감 프로토타입 설계',
    category: 'design',
    categoryLabel: '기획 · UX',
    route: '/projects/sub-04-limbus-ui',
    tags: ['Figma', '디자인 토큰', '다크 모드']
  },
  {
    id: 'sub-05',
    index: '05',
    title: '마비노기 모바일 추석 이벤트 기획',
    kicker: '팀장 · 메인 기획',
    description: '생활 콘텐츠 기반 명절 순환 보상 구조와 예상 비용 산정 기획서',
    category: 'design',
    categoryLabel: '기획 · UX',
    route: '/projects/sub-05-chuseok',
    tags: ['이벤트 기획', '생활 콘텐츠', '비용 산정'],
    image: {
      src: './assets/erins-fragments/event-banner-v1.png',
      alt: '마비노기 모바일 추석 이벤트 배너'
    }
  },
  {
    id: 'sub-06',
    index: '06',
    title: '마비노기 모바일 겨울 이벤트 기획',
    kicker: '팀장 · 기획·문서화',
    description: '3,000만 원 예산 기반 보스 · 보상 테이블 및 QA 체크리스트 설계',
    category: 'design',
    categoryLabel: '기획 · UX',
    route: '/projects/sub-06-winter',
    tags: ['예산 기획', 'DB 설계', 'QA'],
    image: {
      src: './assets/erins-fragments/event-banner-v2-nao.png',
      alt: '마비노기 모바일 겨울 이벤트 배너'
    }
  },
  {
    id: 'sub-07',
    index: '07',
    title: '메이플 키우기 데이터 분석',
    kicker: '팀장 · 로깅 모델·분석',
    description: '14일 4계층 로그를 기반으로 표시 전투력과 실데미지 괴리를 검증',
    category: 'data',
    categoryLabel: '데이터 · QA',
    route: '/projects/sub-07-maple',
    tags: ['로깅', 'Excel', 'QA']
  },
  {
    id: 'sub-08',
    index: '08',
    title: '림버스 거울던전 클리어 타임 분석',
    kicker: '1인 분석',
    description: '8종 키워드 덱 실측 데이터를 바탕으로 전체 vs 순수 전투 시간 비교',
    category: 'data',
    categoryLabel: '데이터 · QA',
    route: '/projects/sub-08-limbus-analysis',
    tags: ['실측 분석', 'Excel', '키워드 덱']
  },
  {
    id: 'sub-09',
    index: '09',
    title: 'WOW 레벨링 데이터 분석',
    kicker: '팀장 · 실험 설계·분석',
    description: '늑대인간 vs 판다렌 1~20레벨 통제 동선 실험 및 구간별 효율 비교',
    category: 'data',
    categoryLabel: '데이터 · QA',
    route: '/projects/sub-09-wow',
    tags: ['실험 설계', '플레이 데이터', '동선 분석']
  },
  {
    id: 'sub-10',
    index: '10',
    title: '개발자 공감 이모티콘',
    kicker: '1인 기획 · 그래픽 제작',
    description: '준수 vs 엔진 사랑단 2캐릭터 대비와 연계 대사로 구성한 벡터 15종',
    category: 'design',
    categoryLabel: '기획 · UX',
    route: '/projects/sub-10-emoticons',
    tags: ['Illustrator', '벡터 그래픽', '15종']
  },
  {
    id: 'sub-11',
    index: '11',
    title: '전공 포트폴리오 수업 과제 컬렉션',
    kicker: '수업 과제 아카이브 11종',
    description: 'Java 람다, TOP50 체험, 원신 7.4 BM 개편, 대리 드라이버 웹 게임 등 11종 모음',
    category: 'coursework',
    categoryLabel: '과제 컬렉션',
    route: '/projects/sub-11-coursework',
    tags: ['Java 람다', 'BM 기획', '웹 게임']
  }
];

export const EDUCATION_TIMELINE = [
  {
    period: '2024.03 ~ 2027.02',
    badge: '재학 · 졸업예정',
    title: '유한대학교',
    subtitle: '컴퓨터소프트웨어공학부 게임콘텐츠전공',
    note: '전문학사 졸업예정 · 3학년 · 평점 4.5 / 4.5'
  },
  {
    period: '2021.08 ~ 2023.05',
    badge: '복무 만료',
    title: '사회복무요원',
    subtitle: '2021.08.12 ~ 2023.05.11',
    note: '성실 복무 만료'
  },
  {
    period: '2019.06 ~ 2021.02',
    badge: '학력',
    title: 'CHRIST (Deemed to be University)',
    subtitle: 'BBA · 2학년 중퇴',
    note: '진학 전 현지 어학연수 (2018.11 ~ 2019.02)'
  },
  {
    period: '2016.03 ~ 2019.02',
    badge: '학력',
    title: '서울디지텍고등학교',
    subtitle: '게임개발과 졸업',
    note: 'VR 봉오동 전투 전시·도쿄게임쇼 시연 · 레이존 주니어 개발자 (2018.12~2019.01)'
  }
] as const;

export const ACHIEVEMENTS = [
  { kind: '이수', text: 'Comento 데이터 엔지니어링 직무부트캠프 수료 (과제 4건 완수)' },
  { kind: '수상', text: '2026 교내 모의 입사 경진대회 장려상 수상' },
  { kind: '선정', text: '2026학년도 2학기 캡스톤 디자인 우수작품 선정', route: '/projects/project-04-capstone' },
  { kind: '수상', text: '누리살이 · GameAify AI 기술상 수상', route: '/projects/project-02-nuri' },
  { kind: '자격', text: 'SQLD · 한국데이터산업진흥원 (2024.12.13)' },
  { kind: '활동', text: '교수학습지원센터·교무처 행정 근로장학생 (1년 6개월)' },
  { kind: '활동', text: '전공 대표 · MT 기획 및 예산 집행' },
  { kind: '자격', text: 'ITQ 한글 엑셀 A등급 · 한글파워포인트 B등급' }
] as const;
